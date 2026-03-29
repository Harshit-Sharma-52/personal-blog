"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Container from "./container";
import ThemeToggle from "./theme-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/newsletter", label: "Newsletter" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="px-4 pt-4 sm:px-6 sm:pt-6">
      <Container>
        <div className="flex min-h-14 items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 sm:px-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/assets/images/image-avatar.jpg"
              alt="Paulina profile photo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-cover"
            />
          </Link>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav className="hidden items-center gap-6 md:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={
                      isActive
                        ? "text-sm font-medium tracking-[-0.2px] text-[var(--foreground)] underline decoration-2 underline-offset-4"
                        : "text-sm font-medium tracking-[-0.2px] text-[var(--foreground)] underline-offset-4 transition-colors hover:text-[var(--foreground)]"
                    }
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
