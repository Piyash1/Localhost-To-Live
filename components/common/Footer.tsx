"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Twitter, Linkedin } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Documentation", href: "/docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Community", href: "/community" },
      { label: "Contact", href: "/contact" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="wrapper py-12 px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="Logo" width={32} height={32} className="w-8 h-8" />
              <span className="font-bold text-xl">
                Localhost<span className="text-primary">ToLive</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground w-3/4 mb-6">
              Deploy your local projects to the world with ease. Fast, secure,
              and reliable hosting for developers.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://x.com/AsT3RoidOP"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="size-5" />
              </Link>
              <Link
                href="https://github.com/Piyash1"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/moniruzzamanpiyash/"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </Link>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} LocalhostToLive Inc. All rights
            reserved.
          </p>
          <p className="mt-2 text-red-500">
            Made by{" "}
            <Link
              href="https://moniruzzamanpiyash.netlify.app/"
              className="text-red-700 hover:text-red-800 transition-colors underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Piyash
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
