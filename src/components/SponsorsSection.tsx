"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import { cn } from "@/lib/utils";

const sponsors = [
  { name: "Innovate Africa", logo: "/sponsors/innovate-africa.svg" },
  { name: "Quantum Leap", logo: "/sponsors/quantum-leap.svg" },
  { name: "Stellar Bank", logo: "/sponsors/stellar-bank.svg" },
  { name: "Heritage Group", logo: "/sponsors/heritage-group.svg" },
  { name: "Nexus Media", logo: "/sponsors/nexus-media.svg" },
  { name: "Apex Industries", logo: "/sponsors/apex-industries.svg" },
];

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.66, ease: [0.22, 1, 0.36, 1] },
  },
};

type MotionElementProps<T extends keyof HTMLElementTagNameMap> = Omit<
  HTMLMotionProps<T>,
  "children"
> & {
  children?: ReactNode;
};

export default function SponsorsSection({ className, ...props }: MotionElementProps<"section">) {
  return (
    <motion.section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className={cn("bg-[#121212] px-5 py-24 sm:px-8 lg:px-10", className)}
      {...props}
    >
      <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
        <h2
          id="sponsors-heading"
          className="text-balance text-4xl font-black uppercase leading-none tracking-normal text-white sm:text-5xl"
        >
          Our Esteemed <span className="text-[#D4AF37]">Partners</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-8 text-zinc-300">
          We are proud to collaborate with industry leaders who share our commitment to celebrating African excellence and innovation.
        </p>
      </motion.div>
      <motion.div
        variants={staggerContainer}
        className="mx-auto mt-12 grid max-w-5xl grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 lg:grid-cols-6"
      >
        {sponsors.map((sponsor) => (
          <motion.div
            key={sponsor.name}
            variants={fadeUp}
            className="flex justify-center grayscale transition hover:grayscale-0"
          >
            <Image
              src={sponsor.logo}
              alt={sponsor.name}
              width={140}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}