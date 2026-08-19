import { NavLink } from "react-router";
import type { ComponentType } from "react";
import { MapPinIcon, GitHubIcon, InstagramIcon, FacebookIcon } from "@/components/common/icons";

type FooterLink = { label: string; to?: string; href?: string };

const pageLinks: FooterLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

const resourceLinks: FooterLink[] = [
  { label: "GitHub Boilerplates", href: "https://github.com/topics/boilerplate" },
  { label: "CodePen Examples", href: "https://codepen.io" },
  { label: "MDN Web Docs", href: "https://developer.mozilla.org" },
];

const connectLinks: { label: string; href: string; icon: ComponentType<{ className?: string }> }[] = [
  { label: "GitHub", href: "https://github.com/USJRThomas", icon: GitHubIcon },
  { label: "Instagram", href: "", icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/charlinebahio18", icon: FacebookIcon },
];

function FooterLinkGroup({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {link.to ? (
              <NavLink
                to={link.to}
                className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {link.label}
              </NavLink>
            ) : (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <p className="text-base font-bold text-[var(--color-text-primary)]">
              Thomas L. Patalinghug
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">IT Student</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)]">
              <MapPinIcon />
              Cebu, Philippines
            </p>
          </div>

          <FooterLinkGroup title="Pages" links={pageLinks} />
          <FooterLinkGroup title="Resources" links={resourceLinks} />

          {/* Connect */}
          <div>
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">Connect</p>
            <ul className="mt-4 space-y-2.5">
              {connectLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[var(--color-border)] pt-6">
          <p className="text-center text-sm text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} Thomas L. Patalinghug. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
