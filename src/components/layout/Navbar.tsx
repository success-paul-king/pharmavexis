
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Thermometer,
  ScanBarcode,
  CalendarClock,
  ShieldAlert,
  Truck,
  ShieldCheck,
  BrainCircuit,
  ClipboardCheck,
  ChartNoAxesCombined,
  Network,
  Factory,
  Pill,
  Hospital,
  BookOpen,
  FileText,
  Building2,
  Users,
  Mail,
} from "lucide-react";

import Logo from "../common/Logo";
import { navigation } from "../../data/navigation";

const icons = {
  thermometer: Thermometer,
  barcode: ScanBarcode,
  calendar: CalendarClock,
  alert: ShieldAlert,
  truck: Truck,
  shield: ShieldCheck,
  brain: BrainCircuit,
  clipboard: ClipboardCheck,
  chart: ChartNoAxesCombined,
  network: Network,
  factory: Factory,
  pill: Pill,
  hospital: Hospital,
  book: BookOpen,
  file: FileText,
  building: Building2,
  users: Users,
  mail: Mail,
};

export default function Navbar() {
  const {pathname}=useLocation()
  const currentGroup = navigation.find(group =>
    pathname === group.href || pathname.startsWith(group.href + "/") ||
    group.items?.some(item=>item.href===pathname)
  )?.label
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        document.querySelector<HTMLButtonElement>('header button[aria-expanded="true"]')?.focus()
        setActiveMenu(null);
        setMobileOpen(false);
        setMobileGroup(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  };

  const handleNavigation = () => {
    closeMenus();

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  const menuItems = navigation.filter(
    (group) => group.href !== "/"
  );

  const selectedGroup = menuItems.find(
    (group) => group.label === activeMenu
  );

  // Shared animated underline
  const renderUnderline = () => (
    <motion.span
      layoutId="desktop-navigation-indicator"
      className="absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-mint"
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 380,
              damping: 32,
            }
      }
    />
  );

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled || activeMenu || mobileOpen
          ? "bg-midnight/95 backdrop-blur-xl border-b border-white/10"
          : "bg-midnight/95 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div
        className="relative mx-auto max-w-360 px-5 lg:px-8"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Brand logo */}
          <div onClick={handleNavigation}>
            <Logo />
          </div>

          {/* Desktop navigation */}
          <LayoutGroup id="pharmavexis-navbar">
            <nav
              aria-label="Main navigation"
              className="hidden xl:flex items-center gap-4 2xl:gap-6"
            >

              {/* Home */}
              <NavLink
                to="/"
                end
                onClick={handleNavigation}
                onMouseEnter={() => setActiveMenu(null)}
                className={({ isActive }) =>
                  `relative block whitespace-nowrap py-5 text-[13px] font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-mint"
                      : "text-white/75 hover:text-mint"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    Home
                    {isActive && renderUnderline()}
                  </>
                )}
              </NavLink>

              {/* Other navigation items */}
              {menuItems.map((group) => (
                <div key={group.label}>
                  {group.items ? (
                    <button
                      type="button"
                      aria-expanded={activeMenu === group.label}
                      aria-controls="desktop-mega-menu"
                      onKeyDown={event=>{
                        if(event.key==="ArrowDown"){
                          event.preventDefault()
                          setActiveMenu(group.label)
                          requestAnimationFrame(()=>document.querySelector<HTMLAnchorElement>("#desktop-mega-menu a")?.focus())
                        }
                      }}
                      onMouseEnter={() =>
                        setActiveMenu(group.label)
                      }
                      onClick={event => setActiveMenu(
                        event.detail===0 && activeMenu===group.label ? null : group.label
                      )}
                      className={`relative flex items-center gap-1.5 whitespace-nowrap py-5 text-[13px] font-medium transition-colors ${
                        activeMenu === group.label || currentGroup === group.label
                          ? "text-mint"
                          : "text-white/75 hover:text-mint"
                      }`}
                    >
                      {group.label}

                      {currentGroup === group.label && renderUnderline()}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          activeMenu === group.label
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={group.href}
                      end
                      onMouseEnter={() => setActiveMenu(null)}
                      onClick={handleNavigation}
                      className={({ isActive }) =>
                        `relative block whitespace-nowrap py-5 text-[13px] font-medium transition-colors duration-300 ${
                          isActive
                            ? "text-mint"
                            : "text-white/75 hover:text-mint"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {group.label}

                          {isActive && renderUnderline()}
                        </>
                      )}
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>
          </LayoutGroup>

          {/* Desktop actions */}
          <div className="hidden xl:flex items-center gap-4">
            <Link
              to="/demo"
              onClick={handleNavigation}
              className="whitespace-nowrap text-sm text-white/80 transition-colors hover:text-mint"
            >
              Try demo
            </Link>

            <Link
              to="/request-demo"
              onClick={handleNavigation}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-midnight transition-all hover:bg-white hover:shadow-[0_0_30px_#A3F7BF30]"
            >
              Request a demo

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setActiveMenu(null);
            }}
            className="xl:hidden rounded-lg border border-white/10 p-2.5 text-mint"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {selectedGroup?.items && (
            <motion.div
              id="desktop-mega-menu"
              key={selectedGroup.label}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : -8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -8,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="absolute left-8 right-8 top-full hidden xl:block"
            >
              <div className="overflow-hidden rounded-b-2xl border border-white/10 bg-emerald-dark shadow-2xl">
                <div className="grid grid-cols-[1fr_280px]">

                  {/* Mega menu links */}
                  <div className="p-8">
                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                      Explore {selectedGroup.label}
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {selectedGroup.items.map((item) => {
                        const Icon =
                          icons[item.icon as keyof typeof icons] ||
                          Network;

                        return (
                          <Link
                            key={item.href}
                            to={item.href}
                            aria-current={pathname===item.href?"page":pathname.startsWith(item.href+"/")?"location":undefined}
                            onClick={handleNavigation}
                            className="group flex items-start gap-4 rounded-xl border border-transparent p-4 transition-all hover:border-mint/15 hover:bg-white/5"
                          >
                            <div className="shrink-0 rounded-lg border border-mint/10 bg-mint/5 p-3 text-mint transition-colors group-hover:bg-mint/15">
                              <Icon size={21} />
                            </div>

                            <div>
                              <h3 className="mb-1 text-sm font-semibold tracking-normal text-white group-hover:text-mint">
                                {item.title}
                              </h3>

                              <p className="text-xs leading-relaxed text-muted">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Featured panel */}
                  <div className="relative flex flex-col justify-between overflow-hidden border-l border-white/10 bg-midnight/60 p-7">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex rounded-xl border border-mint/20 bg-mint/5 p-4 text-mint">
                        <Network size={30} />
                      </div>

                      <p className="mb-3 text-xs uppercase tracking-widest text-mint">
                        Connected intelligence
                      </p>

                      <h3 className="mb-4 text-2xl font-semibold leading-tight">
                        Every dose matters.
                      </h3>

                      <p className="text-sm leading-relaxed text-muted">
                        Explore a connected approach to pharmaceutical
                        integrity and supply chain visibility.
                      </p>
                    </div>

                    <Link
                      to={selectedGroup.href}
                      onClick={handleNavigation}
                      className="relative mt-8 flex items-center gap-2 text-sm font-medium text-mint hover:text-white"
                    >
                      Explore {selectedGroup.label}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}
            className="xl:hidden max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-white/10 bg-midnight px-5 py-5"
          >
            {/* Mobile Home */}
            <NavLink
              to="/"
              end
              onClick={handleNavigation}
              className={({ isActive }) =>
                `mb-2 flex items-center justify-between rounded-xl px-4 py-4 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-mint/10 text-mint"
                    : "text-white hover:bg-white/5 hover:text-mint"
                }`
              }
            >
              Home
              <ArrowRight size={17} />
            </NavLink>

            {/* Mobile menu items */}
            {menuItems.map((group) => (
              <div
                key={group.label}
                className="border-b border-white/10"
              >
                {group.items ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={mobileGroup === group.label}
                      onClick={() =>
                        setMobileGroup(
                          mobileGroup === group.label
                            ? null
                            : group.label
                        )
                      }
                      className={`flex w-full items-center justify-between py-4 text-left ${currentGroup===group.label?"text-mint":"text-white"}`}
                    >
                      {group.label}

                      <ChevronDown
                        size={17}
                        className={`transition-transform ${
                          mobileGroup === group.label
                            ? "rotate-180 text-mint"
                            : ""
                        }`}
                      />
                    </button>

                    {mobileGroup === group.label && (
                      <div className="space-y-2 pb-4">
                        <Link className="block py-2 text-sm text-mint" to={group.href} onClick={handleNavigation}>Explore {group.label} →</Link>
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            aria-current={pathname===item.href?"page":pathname.startsWith(item.href+"/")?"location":undefined}
                            onClick={handleNavigation}
                            className="block rounded-lg bg-white/5 p-3"
                          >
                            <p className="text-sm text-mint">
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs text-muted">
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={group.href}
                    end
                    onClick={handleNavigation}
                    className={({ isActive }) =>
                      `my-2 flex items-center justify-between rounded-xl px-4 py-4 transition-colors ${
                        isActive
                          ? "bg-mint/10 text-mint"
                          : "text-white hover:bg-white/5 hover:text-mint"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {group.label}
                        {isActive && <ArrowRight size={17} />}
                      </>
                    )}
                  </NavLink>
                )}
              </div>
            ))}

            {/* Mobile action buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                to="/demo"
                onClick={handleNavigation}
                className="rounded-lg border border-white/20 px-4 py-3 text-center text-sm"
              >
                Try demo
              </Link>

              <Link
                to="/request-demo"
                onClick={handleNavigation}
                className="rounded-lg bg-mint px-4 py-3 text-center text-sm font-semibold text-midnight"
              >
                Request a demo
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
