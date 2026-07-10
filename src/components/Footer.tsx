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
  { name: "Facebook", href: "#", icon: Facebook }
];

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative border-t border-white/10 bg-[#0A0A0A] px-5 py-16 text-white sm:px-8 lg:px-10"
    >
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/20 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Image
              src="/halloffame-logo.png"
              alt="Africa Hall of Fame"
              width={80}
              height={80}
              className="h-16 w-auto object-contain"
            />
            <p className="text-sm leading-6 text-zinc-300">
              Celebrating the game-changers, innovators, and legends shaping our continent's future.
            </p>
            <div className="flex space-x-6">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-zinc-400 hover:text-[#F4D56A]"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNav.company.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-sm leading-6 text-zinc-300 hover:text-[#F4D56A]"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNav.legal.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-sm leading-6 text-zinc-300 hover:text-[#F4D56A]"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Subscribe</h3>
                <p className="mt-6 text-sm text-zinc-300">
                  Get the latest news and updates from the Africa Hall of Fame.
                </p>
                <form className="mt-6 flex max-w-md gap-x-4">
                  <label htmlFor="email-address" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="min-w-0 flex-auto border border-white/20 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-[#D4AF37] sm:text-sm sm:leading-6"
                    placeholder="Enter your email"
                  />
                  <Button
                    type="submit"
                    className="flex-none border-[#D4AF37] bg-[#D4AF37] text-[#121212] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
                  >
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-zinc-400">
            &copy; {new Date().getFullYear()} Africa Hall of Fame. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}