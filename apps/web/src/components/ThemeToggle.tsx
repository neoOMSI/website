import { useEffect, useState } from "preact/hooks";
import { Icon } from "./Icon";

export type Theme = "light" | "dark";

function storedTheme(): string | null {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.dataset.themeSwitching = "true";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      delete root.dataset.themeSwitching;
    });
  });
  root.dataset.theme = next;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", next === "light" ? "#fffaf2" : "#171614");
  }
  document.dispatchEvent(
    new CustomEvent("neoomsi:theme", { detail: next, bubbles: true }),
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const initial: Theme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(initial);

    const query = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (!storedTheme()) {
        const next: Theme = e.matches ? "light" : "dark";
        applyTheme(next);
        setTheme(next);
      }
    };
    query.addEventListener("change", onSystemChange);
    return () => query.removeEventListener("change", onSystemChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setTheme(next);
  };

  const light = theme === "light";

  return (
    <button
      type="button"
      class="theme-toggle"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
    >
      <Icon name={light ? "dark_mode" : "light_mode"} size={18} />
    </button>
  );
}

export default ThemeToggle;
