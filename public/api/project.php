<?php
/**
 * Start a Project form handler (Contact page). The site itself is static; the host runs
 * this one file with PHP, records the enquiry as a lead in ORVANN's CRM and emails the
 * details to ORVANN.
 *
 * Sent from info@orvann.com through the host's own mail service (orvann.com's mail and SPF
 * are on Hostinger), with Reply-To set to the visitor, so a reply goes straight to them.
 * The email goes first and the visitor is answered as soon as it has; the lead then goes to
 * the CRM, and if the CRM does not take it a short alert email says so. Either one arriving
 * counts as sent.
 * Answers JSON to the page's script; without JavaScript it redirects back to the form with
 * ?sent=1 or ?failed=1.
 */
declare(strict_types=1);

require __DIR__ . '/mailer.php';
require __DIR__ . '/guard.php';

const RECIPIENT = 'info@orvann.com';
const SENDER = 'info@orvann.com';

// Where the CRM is and the key it knows this site by: ['url' => …, 'key' => …]. The key is
// a secret, so the file is kept out of the repository (see crm-config.example.php);
// without it the form only emails.
const CRM_CONFIG = __DIR__ . '/crm-config.php';

// The form's lists, by the id it sends (the CRM's own ids) and named for the email. Keep
// them in step with src/content/lead-options.ts and the CRM's app/config.php.
$services = [
    'strategy' => 'Business development & growth strategies',
    'launch' => 'Launching a new project or expanding into markets',
    'marketing' => 'Marketing & brand development',
    'digital' => 'Software & digital solutions',
    'commercial' => 'Partnerships & commercial services',
    'unsure' => 'Another service or an unspecified need',
];
$jobTitles = [
    'owner' => 'Business Owner / Founder',
    'ceo' => 'CEO / General Manager',
    'marketing-head' => 'Marketing Manager',
    'manager' => 'Department Manager',
    'employee' => 'Employee / Specialist',
    'freelancer' => 'Freelancer',
    'student' => 'Student',
    'other' => 'Other',
];
$regions = [
    'cairo' => 'Cairo',
    'giza' => 'Giza',
    'qalyubia' => 'Qalyubia',
    'alexandria' => 'Alexandria',
    'beheira' => 'Beheira',
    'matrouh' => 'Matrouh',
    'sharqia' => 'Sharqia',
    'dakahlia' => 'Dakahlia',
    'gharbia' => 'Gharbia',
    'monufia' => 'Monufia',
    'kafr-el-sheikh' => 'Kafr El Sheikh',
    'damietta' => 'Damietta',
    'port-said' => 'Port Said',
    'ismailia' => 'Ismailia',
    'suez' => 'Suez',
    'north-sinai' => 'North Sinai',
    'south-sinai' => 'South Sinai',
    'fayoum' => 'Fayoum',
    'beni-suef' => 'Beni Suef',
    'minya' => 'Minya',
    'assiut' => 'Assiut',
    'sohag' => 'Sohag',
    'qena' => 'Qena',
    'luxor' => 'Luxor',
    'aswan' => 'Aswan',
    'red-sea' => 'Red Sea',
    'new-valley' => 'New Valley',
    'saudi' => 'Saudi Arabia',
    'uae' => 'United Arab Emirates',
    'kuwait' => 'Kuwait',
    'qatar' => 'Qatar',
    'bahrain' => 'Bahrain',
    'oman' => 'Oman',
    'other-country' => 'Another Country',
];
$timelines = [
    'asap' => 'Immediately',
    'month' => 'Within a Month',
    'quarter' => 'Within 3 Months',
    'exploring' => 'Just Exploring',
];
$budgets = [
    'lt-10k' => 'Under EGP 10,000',
    '10k-50k' => 'EGP 10,000 - 50,000',
    '50k-200k' => 'EGP 50,000 - 200,000',
    'gt-200k' => 'Over EGP 200,000',
    'unknown' => 'Not Decided Yet',
];

$wantsJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
$lang = ($_POST['lang'] ?? '') === 'ar' ? 'ar' : 'en';

/** Answers and stops. (Plain PHP 7 syntax: the host's PHP version may vary.) */
function finish(bool $ok, int $status, bool $wantsJson, string $lang): void
{
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok]);
    } else {
        $page = $lang === 'ar' ? '/ar/contact-us/' : '/contact-us/';
        header('Location: ' . $page . ($ok ? '?sent=1' : '?failed=1') . '#project-form', true, 303);
    }
    exit;
}

/**
 * Ends the visitor's request (their answer is already written) and keeps this script
 * running, so the CRM's slower call does not keep them waiting. Where the server cannot,
 * the visitor simply waits for it, as before.
 */
function release(): void
{
    ignore_user_abort(true);
    if (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    } elseif (function_exists('litespeed_finish_request')) {
        litespeed_finish_request();
    } else {
        flush();
    }
}

/** Writes the answer to the visitor without ending the script (finish() does both). */
function answer(bool $ok, int $status, bool $wantsJson, string $lang, string $page): void
{
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok]);
    } else {
        header('Location: ' . $page . ($ok ? '?sent=1' : '?failed=1') . '#project-form', true, 303);
    }
}

/** A short email telling ORVANN that the CRM did not take a submission the email carried. */
function crmAlert(string $what, string $name, string $email, string $reason): void
{
    $subject = 'Not in the CRM: ' . $what . ' from ' . $name;
    $body = "The website emailed this " . $what . " to " . RECIPIENT . ", but the CRM did not record it.\n"
        . "Reason: " . $reason . "\n\nName: " . $name . "\nEmail: " . $email . "\n\n"
        . "Add it to the CRM by hand from the original email.\n";
    sendMail(RECIPIENT, SENDER, $subject, $body, [
        'From' => 'ORVANN Website <' . SENDER . '>',
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit',
    ]);
}

/** One line of text: no line breaks (they could inject mail headers), trimmed and capped. */
function line(string $key, int $max): string
{
    $value = trim(preg_replace('/[\r\n\t]+/', ' ', (string) ($_POST[$key] ?? '')));
    return mb_substr($value, 0, $max);
}

/** A choice from one of the lists above: its id, or nothing when it is not on the list. */
function choice(string $key, array $list): string
{
    $id = line($key, 40);
    return isset($list[$id]) ? $id : '';
}

/** Records the lead in the CRM (POST to its /api/leads, as JSON). False if it did not take it. */
function sendToCrm(string $url, string $key, array $lead): bool
{
    if (!function_exists('curl_init')) {
        return false;
    }
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($lead, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE),
        // The key tells the CRM this is the website's server, not one visitor to rate limit.
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Accept: application/json', 'X-CRM-Key: ' . $key],
        CURLOPT_RETURNTRANSFER => true,
        // The visitor is waiting: a CRM that is slow or down must not hold up the email.
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_TIMEOUT => 6,
    ]);
    $response = curl_exec($request);
    $status = (int) curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    $result = is_string($response) ? json_decode($response, true) : null;

    return $status >= 200 && $status < 300 && is_array($result) && ($result['ok'] ?? false) === true;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(false, 405, $wantsJson, $lang);
}

// Honeypot: people never see this field. A bot that fills it gets a quiet "thank you".
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    finish(true, 200, $wantsJson, $lang);
}

// The page's script adds how long the form was open (guard.php). Without it the post did not
// come through the page: a bot posting straight here, or a person without JavaScript, who is
// told it could not be sent (that message gives info@orvann.com).
$seconds = formSeconds();
if ($seconds === null) {
    spamLog('project', 'sent without the page\'s script', line('name', 120), line('email', 200));
    finish(false, 422, $wantsJson, $lang);
}

$name = line('name', 120);
$jobTitle = choice('job_title', $jobTitles);
$company = line('company', 160);
$email = line('email', 200);
$phone = line('phone', 60);
$region = choice('region', $regions);
$city = line('city', 120);
// The topic is optional on the page; without one the enquiry is filed as "unsure".
$need = line('need', 40);
if ($need === '') {
    $need = 'unsure';
}
$timeline = choice('timeline', $timelines);
$budget = choice('budget', $budgets);
$goal = mb_substr(trim(str_replace("\r\n", "\n", (string) ($_POST['goal'] ?? ''))), 0, 4000);

// The name, email, company, phone and need are required on the page; the rest is optional there too.
if ($name === '' || $company === '' || $phone === '' || $goal === '' || !isset($services[$need]) || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    finish(false, 422, $wantsJson, $lang);
}

// Junk gets the same quiet "thank you" as the honeypot, and goes no further (guard.php).
$junk = $seconds < MIN_SECONDS ? 'filled in ' . $seconds . ' s' : junkReason(['name' => $name, 'email' => $email, 'phone' => $phone, 'company' => $company, 'city' => $city], $goal);
if ($junk === '') {
    $junk = floodReason('project', $goal);
}
if ($junk !== '') {
    spamLog('project', $junk, $name, $email);
    finish(true, 200, $wantsJson, $lang);
}

$rows = [
    'Name' => $name,
    'Job title' => $jobTitles[$jobTitle] ?? '',
    'Company' => $company,
    'Email' => $email,
    'Phone / WhatsApp' => $phone,
    'Governorate / Country' => $regions[$region] ?? '',
    'City / Area' => $city,
    'What would you like to discuss?' => $services[$need],
    'When do you need to start?' => $timelines[$timeline] ?? '',
    'Estimated budget range' => $budgets[$budget] ?? '',
    'Form language' => $lang === 'ar' ? 'Arabic' : 'English',
];
$body = "New discovery session request from the website (contact form).\n\n";
foreach ($rows as $label => $value) {
    $body .= $label . ': ' . ($value === '' ? '(not given)' : $value) . "\n";
}
$body .= "\nTheir need:\n" . $goal . "\n";

$subject = 'Project enquiry: ' . $name . ($company !== '' ? ' (' . $company . ')' : '');
$headers = [
    'From' => 'ORVANN Website <' . SENDER . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
];

$sent = sendMail(RECIPIENT, SENDER, $subject, $body, $headers);

// The email comes first: once it has gone, the visitor is told at once, and the CRM is
// sent the same enquiry after that. If the CRM does not take it, a short alert email says so.
if ($sent) {
    answer(true, 200, $wantsJson, $lang, $lang === 'ar' ? '/ar/contact-us/' : '/contact-us/');
    release();
}

$crm = is_file(CRM_CONFIG) ? (array) require CRM_CONFIG : [];
$crmUrl = (string) ($crm['url'] ?? '');
$recorded = $crmUrl !== '' && sendToCrm($crmUrl, (string) ($crm['key'] ?? ''), [
    'full_name' => $name,
    'email' => $email,
    'phone' => $phone,
    'company' => $company,
    'job_title' => $jobTitle,
    'region' => $region,
    'city' => $city,
    'service' => $need,
    'timeline' => $timeline,
    'budget' => $budget,
    'message' => $goal,
    'source' => 'orvann.com (' . $lang . ')',
]);

if ($sent) {
    if (!$recorded) {
        crmAlert('enquiry', $name, $email, $crmUrl === '' ? 'the CRM is not connected on this server (no crm-config.php)' : 'the CRM did not accept it');
    }
    exit;
}
if (!$recorded) {
    // Not sent at all: the person is told so, and a second try must not count as a repeat.
    floodForget('project', $goal);
}
finish($recorded, $recorded ? 200 : 500, $wantsJson, $lang);
