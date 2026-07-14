"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";

const footerNav = {
  company: [
    { name: "About", href: "#about" },
    { name: "Inductees", href: "#inductees" },
    { name: "G.O.A.T. Awards", href: "#goat-awards" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Contact Us", href: "#" },
  ],
};

// The Facebook icon from lucide-react seems to be causing a build error in your
// environment. As a robust workaround, here is the icon defined as a custom
// component. This will resolve the error.
const Facebook = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Twitter = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.9 3.3 4.9s-5.2-.1-7.1-2.4c-1.9 1.4-6.7 1.4-6.7 1.4s-1.8-1.1-2.5-2.8c-1.1-2.5-2.8-7.1-2.8-7.1s1.5.1 2.5 1.1c1.1 1.1 5.8 1.1 5.8 1.1s.7-1.1 1.1-2.2c.4-1.1 1.1-2.2 1.1-2.2s-.7.1-1.4.4c-.7.3-1.4.7-1.4.7s2.5-2.2 4.2-3.3c1.8-1.1 3.3-1.4 3.3-1.4s-.5 1.1-1.4 2.2c-.9 1.1-1.4 2.2-1.4 2.2s2.5-.5 3.9-1.1c1.4-.6 2.2-1.1 2.2-1.1z" />
  </svg>
);

const social = [
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "Instagram", href: "#", icon: Instagram },
  { name: "Facebook", href: "#", icon: Facebook },
];

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative border-t border-white/10 bg-[#0A0A0A] px-5 py-16 text-white sm:px-8 lg:px-10"
    >
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_0.75fr_1.35fr] lg:gap-12">
          <div className="max-w-sm space-y-6 sm:col-span-2 lg:col-span-1">
            <Image
              src="/halloffame-logo.png"
              alt="Africa Hall of Fame"
              width={80}
              height={80}
              loading="eager"
              className="h-16 w-auto object-contain"
              style={{ width: "auto", height: "4rem" }}
            />
            <p className="text-sm leading-6 text-zinc-300">
              Celebrating the game-changers, innovators, and legends shaping our continent&apos;s future.
            </p>
            <div className="flex gap-5">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex size-10 items-center justify-center border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-[#D4AF37]/45 hover:text-[#F4D56A]"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Company links">
            <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
            <ul role="list" className="mt-4 space-y-3 sm:mt-6">
              {footerNav.company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm leading-6 text-zinc-300 transition-colors hover:text-[#F4D56A]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal links">
            <h3 className="text-sm font-semibold leading-6 text-white">Legal</h3>
            <ul role="list" className="mt-4 space-y-3 sm:mt-6">
              {footerNav.legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm leading-6 text-zinc-300 transition-colors hover:text-[#F4D56A]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold leading-6 text-white">Subscribe</h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-300 sm:mt-6">
              Get the latest news and updates from the Africa Hall of Fame.
            </p>
            <form className="mt-5 flex w-full max-w-md flex-col gap-3 sm:mt-6 sm:flex-row">
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-12 min-w-0 flex-1 border border-white/20 bg-white/5 px-3.5 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#D4AF37] sm:text-sm"
                placeholder="Enter your email"
              />
              <Button
                type="submit"
                className="h-12 w-full flex-none border-[#D4AF37] bg-[#D4AF37] px-6 font-black uppercase text-[#121212] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70 sm:w-auto"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 sm:mt-16">
          <p className="text-center text-xs leading-5 text-zinc-400 sm:text-left">
            &copy; {new Date().getFullYear()} Africa Hall of Fame. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
