const running = new WeakMap<HTMLDetailsElement, Animation>();

function toggle(details: HTMLDetailsElement, summary: HTMLElement): void {
  const closing = details.open && !details.hasAttribute("data-closing");
  const from = details.offsetHeight;
  running.get(details)?.cancel();

  details.open = true;
  details.toggleAttribute("data-closing", closing);
  const to = closing ? summary.offsetHeight : details.offsetHeight;

  details.style.overflow = "hidden";
  const animation = details.animate(
    { height: [`${from}px`, `${to}px`] },
    { duration: 240, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
  );
  running.set(details, animation);
  animation.onfinish = () => {
    if (closing) details.open = false;
    details.removeAttribute("data-closing");
    details.style.overflow = "";
    running.delete(details);
  };
}

export function animateFolds(): void {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const summary = event.target.closest<HTMLElement>(".fold > summary");
    const details = summary?.parentElement;
    if (!summary || !(details instanceof HTMLDetailsElement)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    toggle(details, summary);
  });
}
