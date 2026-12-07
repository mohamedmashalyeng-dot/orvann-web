<?php
/**
 * The spam checks the form handlers (project.php, careers.php) share. Included by them only;
 * public/.htaccess refuses it, its store (form-guard.json) and its log (spam.log) to visitors.
 *
 * Until December 2026 the forms' one defence was the honeypot, and junk kept reaching
 * info@orvann.com. Now a submission must also:
 *  - come through the page's own script, which adds `form_time` (how many seconds the form
 *    was open). Bots that post straight to the handler send none. A person without
 *    JavaScript is told the form could not be sent; that message gives info@orvann.com;
 *  - have taken a person's time to fill in (MIN_SECONDS or more);
 *  - read like a person wrote it (junkReason below, which also knows the bot that sent
 *    "Jeremygat (google)" enquiries in December 2026);
 *  - not repeat a message already sent in the last day, nor come from an address that has
 *    sent RATE_BURST in ten minutes or RATE_DAY in a day.
 * Junk is answered with the same "thank you" a person gets, so a bot learns nothing, and is
 * dropped: no email, no CRM lead. Each one leaves a line in api/spam.log (when, which form,
 * why, and the name and email it gave), so a real enquiry caught by mistake can be found
 * there and answered.
 *
 * Plain PHP 7 syntax, like the handlers: the host's PHP version may vary.
 */
declare(strict_types=1);

const GUARD_STORE = __DIR__ . '/form-guard.json';
const SPAM_LOG = __DIR__ . '/spam.log';

// A person needs longer than this to fill in even the required fields.
const MIN_SECONDS = 4;
// Accepted submissions from one address: in ten minutes, and in a day.
const RATE_BURST = 3;
const RATE_DAY = 10;

/** How long the form was open, in seconds, as the page's script reports it; null without the script. */
function formSeconds(): ?int
{
    $value = trim((string) ($_POST['form_time'] ?? ''));
    return preg_match('/^[0-9]{1,9}$/D', $value) ? (int) $value : null;
}

/**
 * Why a submission reads as junk, or '' when it reads like a person. $fields holds what was
 * typed in the one-line fields, by name: 'name', 'email', 'phone', 'company', 'city',
 * 'specialization' (whichever the form has; not the link fields). $message is the free text,
 * if the form has one.
 */
function junkReason(array $fields, string $message): string
{
    $name = (string) ($fields['name'] ?? '');
    $email = (string) ($fields['email'] ?? '');
    $phone = (string) ($fields['phone'] ?? '');
    $company = (string) ($fields['company'] ?? '');
    $short = array_diff_key($fields, ['email' => 0, 'phone' => 0]);
    $all = implode("\n", $short) . "\n" . $message;

    if (preg_match('/@orvann\.com$/i', $email)) {
        return 'gave ORVANN\'s own address as theirs';
    }
    foreach ($short as $value) {
        if (preg_match('~https?://|www\.~i', (string) $value)) {
            return 'a link in a short field';
        }
        if (randomLetters((string) $value)) {
            return 'random letters for a name';
        }
    }
    if (preg_match('~<a\s|href\s*=|\[url|\[link~i', $message)) {
        return 'an HTML or BBCode link';
    }
    if (preg_match_all('~https?://|www\.~i', $message) > 1) {
        return 'several links in the message';
    }
    if ($message !== '' && randomLetters($message)) {
        return 'random letters for a message';
    }
    // ORVANN's clients write in Arabic or English; junk comes in Russian, Chinese, Greek,
    // Georgian, Armenian… Letters of any script but Arabic and Latin give it away.
    if (preg_match('/[^\P{L}\p{Latin}\p{Arabic}]/u', $all)) {
        return 'text in a script other than Arabic or Latin';
    }

    // The bot behind "Jeremygat" (December 2026: a first name with letters stuck on, "google"
    // for a company, a made-up phone number, Dakahlia with Wimbledon for a city).
    // Its numbers are Russian style: an 8 and ten more digits, which no number in Egypt or the
    // Gulf looks like.
    if (preg_match('/^8[0-9]{10}$/D', (string) preg_replace('/[\s().-]+/', '', $phone))) {
        return 'a made-up phone number (8 and ten digits)';
    }
    if (preg_match('/^[A-Za-z]+$/D', $name)
        && in_array(mb_strtolower(trim($company)), ['google', 'yandex', 'facebook', 'gmail', 'yahoo', 'microsoft', 'apple', 'amazon'], true)) {
        return 'a one-word name with "' . $company . '" for a company';
    }
    // Its message: "Hi, I wanted to know your price.", in English or in one of dozens of
    // other languages, each one asking for "your price" and nothing else.
    if (preg_match('/^\W*((hi|hello|hey)\W+)?i (wanted|want) to know your price\W*$/iuD', $message)) {
        return 'the "I wanted to know your price" bot';
    }
    $price = [
        'writing about your the price', 'price for reseller',
        'quer[ií]a saber (tu|su) precio', 'queria saber o seu preço', 'volevo sapere il (tuo|vostro) prezzo',
        'je voulais conna[iî]tre (votre|ton) prix', 'ich wollte (ihren|deinen) preis', 'wollt (är|äre) präis',
        'wilde (uw|je) prijs', 'ønskede at kende din pris', 'ville veta ditt pris', 'ønsket å vite prisen',
        'halusin tietää hintasi', 'ingin tahu harga', 'nilitaka kujua bei', 'gusto kong malaman ang iyong presyo',
        'muốn biết giá', 'qiymətinizi', 'çmimin tuaj', 'prețul (dvs|tău)', 'intengo yakho', 'do phraghas',
        'eich pris', 'poznać (twoją |waszą )?cenę', 'zjistit vaši cenu', 'tudni az árát', 'fiyatınızı',
    ];
    if (preg_match('/(' . implode('|', $price) . ')/iu', $message, $match)) {
        return 'the "your price" bot ("' . $match[0] . '")';
    }

    // What cold sales pitches and junk mail are made of. Each reads as an offer to ORVANN, or
    // as a mailing list, never as a client's need.
    $phrases = [
        'backlinks?', 'guest[- ]?post(s|ing)?', 'link[- ]building', 'domain authority',
        'first page (of|on) google', 'page (1|one) (of|on) google',
        '(traffic|visitors|leads|ranking) (to|for|of) your (web)?site',
        '(improve|boost|increase|redesign|revamp) your (web)?site',
        'your (web)?site(\'s)? (ranking|traffic|seo|speed)',
        'unsubscribe', 'opt[- ]?out', 'remove you from (our|my|the) list',
        'viagra', 'cialis', 'porn', 'payday loans?', 'binary options?',
    ];
    if (preg_match('/\b(' . implode('|', $phrases) . ')\b/iu', $all, $match)) {
        return 'a junk phrase ("' . $match[0] . '")';
    }
    return '';
}

/**
 * One word of Latin letters whose capitals fall at random ("hLkJmNbV"), the way bots fill a
 * field. A name run together in camel case ("AbdElRahman", "MohamedElSayed") keeps longer
 * stretches of small letters after each capital, so it passes.
 */
function randomLetters(string $value): bool
{
    $value = trim($value);
    if (!preg_match('/^[A-Za-z]{6,}$/D', $value)) {
        return false;
    }
    $capitals = preg_match_all('/[A-Z]/', $value);
    $runs = preg_split('/[A-Z]+/', $value, -1, PREG_SPLIT_NO_EMPTY);
    if ($capitals < 3 || count($runs) < 3) {
        return false;
    }
    $small = array_sum(array_map('strlen', $runs));
    return $small / count($runs) < 2.2;
}

/** The visitor's address, as the host gives it (behind Cloudflare, the one it passes on). */
function visitorAddress(): string
{
    $address = (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '');
    return filter_var($address, FILTER_VALIDATE_IP) ? $address : '';
}

/**
 * Whether this submission repeats a recent one or its address has sent too many. If not, it is
 * counted at once (so a burst sent all together is caught too): call it once, just before
 * sending, and floodForget() if the submission then reaches neither the inbox nor the CRM, so
 * the person's retry is not taken for a repeat. Returns why it was refused, or ''.
 */
function floodReason(string $form, string $message): string
{
    $reason = '';
    guardStore(function (array &$hits, array &$messages, int $now) use ($form, $message, &$reason): void {
        [$key, $digest] = floodKeys($form, $message);
        $times = $key !== '' ? ($hits[$key] ?? []) : [];
        $recent = count(array_filter($times, function ($time) use ($now) {
            return $time > $now - 600;
        }));
        if ($recent >= RATE_BURST) {
            $reason = 'more than ' . RATE_BURST . ' from one address in ten minutes';
        } elseif (count($times) >= RATE_DAY) {
            $reason = 'more than ' . RATE_DAY . ' from one address in a day';
        } elseif ($digest !== '' && isset($messages[$digest])) {
            $reason = 'the same message again';
        } else {
            if ($key !== '') {
                $hits[$key] = array_merge($times, [$now]);
            }
            if ($digest !== '') {
                $messages[$digest] = $now;
            }
        }
    });
    return $reason;
}

/** Takes back what floodReason() counted, for a submission that could not be sent. */
function floodForget(string $form, string $message): void
{
    guardStore(function (array &$hits, array &$messages) use ($form, $message): void {
        [$key, $digest] = floodKeys($form, $message);
        if ($key !== '' && !empty($hits[$key])) {
            array_pop($hits[$key]);
        }
        unset($messages[$digest]);
    });
}

/**
 * What the store knows a submission by: its form and hashed address (never the address
 * itself), and a hash of its message (never the text). A message is only compared when it is
 * long enough not to match another by chance.
 */
function floodKeys(string $form, string $message): array
{
    $address = visitorAddress();
    $key = $address !== '' ? $form . ':' . substr(hash('sha256', 'orvann-form|' . $address), 0, 20) : '';
    $normal = trim((string) preg_replace('/\s+/u', ' ', mb_strtolower($message)));
    $digest = mb_strlen($normal) >= 40 ? substr(hash('sha256', $form . '|' . $normal), 0, 24) : '';
    return [$key, $digest];
}

/**
 * Reads api/form-guard.json under a lock, forgets what is a day old, lets $change update it
 * and writes it back. Where the file cannot be opened or locked, nothing is refused.
 */
function guardStore(callable $change): void
{
    $handle = @fopen(GUARD_STORE, 'c+');
    if ($handle === false) {
        return;
    }
    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return;
    }
    $now = time();
    $store = json_decode((string) stream_get_contents($handle), true);
    $hits = is_array($store['hits'] ?? null) ? $store['hits'] : [];
    $messages = is_array($store['messages'] ?? null) ? $store['messages'] : [];
    foreach ($hits as $key => $times) {
        $times = array_values(array_filter((array) $times, function ($time) use ($now) {
            return is_int($time) && $time > $now - 86400;
        }));
        if ($times === []) {
            unset($hits[$key]);
        } else {
            $hits[$key] = $times;
        }
    }
    $messages = array_filter($messages, function ($time) use ($now) {
        return is_int($time) && $time > $now - 86400;
    });

    $change($hits, $messages, $now);

    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) json_encode(['hits' => (object) $hits, 'messages' => (object) $messages]));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
}

/** One line in api/spam.log: when, which form, why, and who it claimed to be. */
function spamLog(string $form, string $reason, string $name, string $email): void
{
    if (is_file(SPAM_LOG) && filesize(SPAM_LOG) > 300000) {
        @rename(SPAM_LOG, SPAM_LOG . '.old');
    }
    $who = mb_substr($name, 0, 60) . ' <' . mb_substr($email, 0, 80) . '>';
    $line = gmdate('Y-m-d H:i:s') . ' UTC  ' . $form . '  ' . $reason . '  ' . $who;
    @file_put_contents(SPAM_LOG, str_replace(["\r", "\n"], ' ', $line) . "\n", FILE_APPEND | LOCK_EX);
}
