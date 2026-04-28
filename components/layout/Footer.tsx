import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/data/siteConfig";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone-800/40 bg-stone-950 text-stone-300">
      <Container size="xl" className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo invert />
            <p className="max-w-xs text-sm leading-relaxed text-stone-400">
              {siteConfig.description}
            </p>
            <div className="flex gap-3 pt-2">
              {siteConfig.social.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-stone-700 px-3 py-1 text-xs uppercase tracking-wider text-stone-300 transition hover:border-amber-500 hover:text-amber-400"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-serif text-lg text-stone-50">Visit</h4>
            <p className="text-sm leading-relaxed text-stone-400">
              {siteConfig.address}
              <br />
              {siteConfig.phone}
              <br />
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-amber-400"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-serif text-lg text-stone-50">Hours</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              {siteConfig.hours.map((h) => (
                <li key={h.day}>
                  <span className="block text-stone-200">{h.day}</span>
                  <span className="text-stone-400">{h.open}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-serif text-lg text-stone-50">Explore</h4>
            <ul className="space-y-2 text-sm">
              {siteConfig.nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-400 transition hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="font-serif italic text-stone-400">
            Crafted with care, served with intent.
          </p>
        </div>
      </Container>
    </footer>
  );
}
