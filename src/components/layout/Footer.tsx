
import {
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import { useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

import Logo from "../common/Logo";

const footerGroups = [
  {
    title: "Platform",
    links: [
      {
        label: "Platform overview",
        href: "/platform",
      },
      { label: "Solutions", href: "/solutions" },
      {label:"Pharmavexis AI",href:"/ai"},
      {label:"Sign up",href:"/signup",
      },
      {
        label: "Technology",
        href: "/technology",
      },
      {
        label: "Security",
        href: "/security",
      },
      {
        label: "Pricing",
        href: "/pricing",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "About us",
        href: "/about",
      },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Our Work", href: "/company/our-work",
      },
      {
        label: "Resources", href: "/resources" },
      { label: "Insights",
        href: "/insights",
      },
      {
        label: "Careers",
        href: "/careers",
      },
      {
        label: "Contact",
        href: "/contact",
      },
    ],
  },
];

const legalLinks = [
  {
    label: "Privacy",
    href: "/privacy",
  },
  {
    label: "Terms",
    href: "/terms",
  },
  {
    label: "Cookies",
    href: "/cookies",
  },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const currentYear = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer className="border-t border-mint/10 bg-[#040e08] text-white">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Main footer */}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.5fr_0.85fr_0.85fr_1fr] lg:gap-10 lg:py-14">

          {/* Brand */}

          <div className="col-span-2 lg:col-span-1">

            <Logo />

            <p className="mt-5 max-w-70 text-sm leading-relaxed text-muted">
              Connected pharmaceutical intelligence.
              Clearer visibility. Better decisions.
            </p>

            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-mint">
              Protect every dose.
            </p>

          </div>

          {/* Navigation columns */}

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`${group.title} footer navigation`}
            >
              <h3 className="mb-5 text-sm font-semibold">
                {group.title}
              </h3>

              <ul className="space-y-3">

                {group.links.map((link) => (
                  <li key={link.href}>

                    <Link
                      to={link.href}
                      className="text-sm text-muted transition-colors hover:text-mint"
                    >
                      {link.label}
                    </Link>

                  </li>
                ))}

              </ul>
            </nav>
          ))}

          {/* Contact */}

          <div className="col-span-2 lg:col-span-1">

            <h3 className="mb-5 text-sm font-semibold">
              Get in touch
            </h3>

            <p className="max-w-65 text-sm leading-relaxed text-muted">
              Let's connect your pharmaceutical operations.
            </p>

            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mint transition-colors hover:text-white"
            >
              Talk to our team

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

          </div>

        </div>

        {/* Bottom footer */}

        <div className="flex flex-col items-start justify-between gap-5 border-t border-white/10 py-6 sm:flex-row sm:flex-wrap sm:items-center">

          <p className="text-xs text-muted">
            © {currentYear} Pharmavexis.
            All rights reserved.
          </p>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center gap-5"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs text-muted transition-colors hover:text-mint"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-mint"
          >
            Back to top

            <ArrowUp
              size={15}
              className="transition-transform group-hover:-translate-y-1"
            />
          </button>

        </div>

      </div>

    </footer>
  );
}
