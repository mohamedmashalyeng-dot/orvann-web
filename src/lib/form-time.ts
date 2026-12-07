import { useEffect, useRef } from "react";

/**
 * How long a form has been open, for the handlers' spam checks (public/api/guard.php): the
 * forms send it as `form_time`, in whole seconds, when they post. Only the page's script adds
 * it, so a bot that posts straight to a handler sends none, and one that fills the form in
 * a moment gives itself away.
 */
export function useFormTime() {
  const opened = useRef(0);
  useEffect(() => {
    opened.current = Date.now();
  }, []);
  return () => String(Math.max(0, Math.round((Date.now() - opened.current) / 1000)));
}
