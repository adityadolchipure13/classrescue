/**
 * Runs in the page before React. The page is already complete HTML, so React starts only when it
 * is needed: the first touch, mouse move or key, a change saved earlier today, or a message in the link.
 * It is written into the page as text, so it cannot use anything from outside this function.
 */
export function startWhenNeeded() {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.querySelectorAll(".today").forEach((place) => (place.textContent = today));

  const held = document.querySelectorAll('script[type="text/held"]');
  if (!held.length) return;

  const signs = ["pointermove", "pointerdown", "touchstart", "keydown", "focusin", "storage"];
  let early = null;
  let started = false;

  function start() {
    if (started) return;
    started = true;
    signs.forEach((sign) => removeEventListener(sign, start, true));
    held.forEach((old) => {
      const script = document.createElement("script");
      script.src = old.getAttribute("src");
      script.async = false;
      old.replaceWith(script);
    });
  }

  // A button pressed before React is ready is remembered, then pressed again.
  function remember(event) {
    const button = event.target.closest("button");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    early = button;
    start();
  }
  addEventListener("click", remember, true);
  addEventListener("app-ready", () => {
    removeEventListener("click", remember, true);
    if (early) early.click();
  }, { once: true });

  let saved = null;
  try { saved = localStorage.getItem("classrescue-day-1"); } catch { /* Storage can be switched off. */ }
  if (saved || location.search) start();
  else signs.forEach((sign) => addEventListener(sign, start, true));
}
