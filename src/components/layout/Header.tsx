"use client";

import { site } from "@/config/site";
import { headerNavigation } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { scrollToSection } from "@/lib/scroll";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useUi } from "@/components/layout/UiProvider";

export function Header() {
  const activeId = useActiveSection();
  const scrolled = useScrolled();
  const { menuOpen, setMenuOpen } = useUi();

  const go = (id: string) => (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        "site-header sticky top-0 z-40 -mb-36 h-36 border-b border-white/15 transition-[background-color,border-color,box-shadow] duration-500",
        scrolled && "border-white/10 bg-[rgba(20,20,20,0.92)] shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md",
      )}
    >
      <Container className="grid h-full grid-cols-[1fr_auto] items-center gap-4 xl:grid-cols-[auto_1fr_auto]">
        <a href="#hero" onClick={go("hero")} aria-label={site.name} className="flex items-center justify-self-start">
          <span data-animate="emblem" className="block">
            <img
              src={site.logoOnDark}
              alt=""
              width={896}
              height={782}
              className="h-24 w-auto object-contain sm:h-28"
            />
          </span>
        </a>

        <nav className="hidden justify-self-center xl:block" aria-label="التنقل الرئيسي">
          <ul className="flex items-center gap-2">
            {headerNavigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-animate="nav-link"
                  className="nav-link nav-on-dark px-3"
                  aria-current={activeId === item.id ? "true" : undefined}
                  onClick={go(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <div className="hidden md:block">
            <Button
              href={createWhatsAppUrl(site.messages.request)}
              magnetic
              animateInner="header-cta-inner"
            >
              تقديم طلب خدمة
            </Button>
          </div>
          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center border border-ivory/40 xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">{menuOpen ? "إغلاق القائمة" : "فتح القائمة"}</span>
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-ivory transition-transform duration-300",
                  menuOpen && "translate-y-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 top-1/2 h-px bg-ivory transition-opacity duration-300",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-ivory transition-transform duration-300",
                  menuOpen && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </Container>
    </header>
  );
}
