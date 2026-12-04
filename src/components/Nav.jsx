"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

// "What we do" opens a dropdown. Each link carries a one-line reason to click,
// as the client's list of 23 November asks.
const whatWeDo = [
  ["/services#reddit-posts", "Reddit posts", "Written for the community, not at it"],
  ["/services#comments", "Comments", "The threads your category already has"],
  ["/services#your-own-subreddit", "Your own subreddit", "Built from nothing and run end to end"],
  ["/#how-it-works", "How it works", "What lands in your inbox, and when"],
  ["/how-to-choose-a-reddit-marketing-agency", "How to choose", "What to ask any Reddit agency before you sign"],
];
const whatWeDoPaths = ["/services", "/how-to-choose-a-reddit-marketing-agency"];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);
  const closeTimer = useRef(null);
  const hovered = useRef(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [pathname]);
  // The header is fixed to the top of the screen. Once the page scrolls it gets a
  // shadow, so it reads as a bar that stays with the reader.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function outside(event) {
      if (
        !menuRef.current?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      )
        setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        dropdownButtonRef.current?.focus();
      }
    }
    function outside(event) {
      if (!dropdownRef.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  // A mouse opens the dropdown on hover. Touch and keyboard use the button. The
  // short delay on leaving lets the pointer cross the gap to the panel, and a
  // click while hovering keeps the panel open instead of closing it.
  function hoverOpen(event) {
    if (event.pointerType !== "mouse") return;
    hovered.current = true;
    clearTimeout(closeTimer.current);
    setMenuOpen(true);
  }
  function hoverClose(event) {
    if (event.pointerType !== "mouse") return;
    hovered.current = false;
    closeTimer.current = setTimeout(() => setMenuOpen(false), 160);
  }
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="container nav-inner">
        <Link href="/" aria-label="Redsheel home" className="brand">
          <Logo />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <div
            ref={dropdownRef}
            className="nav-menu"
            onPointerEnter={hoverOpen}
            onPointerLeave={hoverClose}
          >
            <button
              ref={dropdownButtonRef}
              className="nav-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="nav-what-we-do"
              data-current={whatWeDoPaths.includes(pathname) || undefined}
              onClick={() => setMenuOpen(hovered.current || !menuOpen)}
            >
              What we do
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id="nav-what-we-do" className="nav-dropdown" hidden={!menuOpen}>
              <ul>
                {whatWeDo.map(([href, label, note]) => (
                  <li key={href}>
                    <Link href={href} onClick={() => setMenuOpen(false)}>
                      <strong>{label}</strong>
                      <span>{note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link href="/faq" aria-current={pathname === "/faq" ? "page" : undefined}>
            FAQ
          </Link>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/contact" className="button button-small button-dark">
            Book a call <ArrowUpRight size={15} />
          </Link>
          <button
            ref={toggleRef}
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        ref={menuRef}
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        <span className="mobile-nav-label">What we do</span>
        {whatWeDo.map(([href, label, note]) => (
          <Link key={href} href={href} className="mobile-nav-sub" onClick={() => setOpen(false)}>
            <span>
              <strong>{label}</strong>
              <small>{note}</small>
            </span>
            <ArrowUpRight size={18} />
          </Link>
        ))}
        <Link href="/faq" onClick={() => setOpen(false)}>
          FAQ
          <ArrowUpRight size={18} />
        </Link>
        <Link href="/contact" onClick={() => setOpen(false)}>
          Book a call <ArrowUpRight size={18} />
        </Link>
      </nav>
      <motion.div
        className="reading-progress"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
