"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import { Medal } from "lucide-react";

import { cn } from "@/lib/utils";

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

export default function AboutSection({ className, ...props }: MotionElementProps<"section">) {
  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerContainer}
      className={cn("relative isolate overflow-hidden bg-[#0C0C0C] px-5 py-24 text-white sm:px-8 lg:px-10", className)}
      {...props}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          variants={fadeUp}
          className="relative order-last h-80 w-full lg:order-first lg:h-[32rem]"
          style={{ height: "clamp(20rem, 40vw, 32rem)" }}
        >
          <Image
            src="/about.png"
            alt="A vibrant event at the Africa Hall of Fame"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="rounded-lg object-cover shadow-2xl"
          />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </motion.div>
        <motion.div variants={fadeUp}>
          <p className="inline-flex items-center gap-2 border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.24em] text-[#F4D56A]">
            <Medal className="size-3.5" aria-hidden="true" />
            About The Event
          </p>
          <h2
            id="about-heading"
            className="mt-5 text-balance text-4xl font-black uppercase leading-none tracking-normal sm:text-5xl"
          >
            A Night of <span className="text-[#D4AF37]">Legacy &amp; Inspiration</span>
          </h2>
          <p className="mt-6 text-pretty text-lg leading-8 text-zinc-300">
            The Africa Hall of Fame is more than an institution; it is a grand celebration of the continent&apos;s most influential minds and enduring achievements. Our annual gala brings together pioneers, leaders, and visionaries from every field to honor a legacy of excellence.
          </p>
          <p className="mt-4 text-pretty text-lg leading-8 text-zinc-300">
            This prestigious evening is dedicated to storytelling, connection, and inspiration. We spotlight the journeys of our inductees, creating a powerful narrative of African success that resonates across the globe and empowers the next generation of leaders.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
