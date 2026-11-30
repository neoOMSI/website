import { useEffect, useRef, useState } from "preact/hooks";
import { isActiveRoute, NAV_ITEMS, url } from "../lib/routes";
import { Icon } from "./Icon";

export interface MobileNavProps {
  path: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav({ path }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ??
          [],
      );

    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (e.key === "Tab") {
        const items = focusables();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !drawerRef.current?.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !drawerRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div class="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        class="theme-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? "close" : "menu"} size={20} />
      </button>

      {open && (
        <>
          <div
            class="fixed inset-0 top-16 z-40 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            class="fixed inset-x-0 top-16 z-50 bg-page/98 px-5 py-6 backdrop-blur-md"
          >
            <nav aria-label="Mobile" class="flex flex-col gap-1">
              {NAV_ITEMS.map(({ label, href, route, external }) => {
                const active = isActiveRoute(path, route);
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    class={`flex items-center justify-between py-2.5 text-[16px] font-medium transition-colors ${
                      active ? "text-heading" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      class={
                        active
                          ? "bg-[image:var(--brand-gradient)] bg-[length:100%_2px] bg-left-bottom bg-no-repeat pb-0.5 font-semibold text-heading"
                          : undefined
                      }
                    >
                      {label}
                    </span>
                    <Icon
                      name={external ? "open_in_new" : "chevron_right"}
                      size={17}
                      className={active ? "brand-accent" : "text-muted"}
                    />
                  </a>
                );
              })}
            </nav>
            <div class="mt-5 pt-4">
              <a
                class="btn w-full justify-center gap-2 py-2.5 text-[15px]"
                href={url("/download/")}
                onClick={() => setOpen(false)}
              >
                <Icon name="download" size={18} />
                <span>Download neoOMSI</span>
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default MobileNav;
