"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Award, ChevronRight, Menu } from "lucide-react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = ["Inductees", "The G.O.A.T. Awards", "Nominate", "Events", "YouTube Channel"];

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.12,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

type MotionElementProps<T extends keyof HTMLElementTagNameMap> = Omit<
  HTMLMotionProps<T>,
  "children"
> & {
  children?: ReactNode;
};

type HeroRootProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
};

function HeroRoot({ children, className, ...props }: HeroRootProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative isolate min-h-screen overflow-hidden bg-[#121212] text-white",
        "before:absolute before:inset-0 before:-z-30 before:bg-[radial-gradient(circle_at_85%_15%,rgba(24,54,85,0.72),transparent_26%),radial-gradient(circle_at_18%_12%,rgba(212,175,55,0.14),transparent_30%),linear-gradient(140deg,#121212_0%,#0B1420_44%,#070707_100%)]",
        "after:absolute after:inset-x-0 after:bottom-0 after:-z-20 after:h-2/5 after:bg-[linear-gradient(to_bottom,transparent,#121212_65%)]",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

function HeroNav({ className, ...props }: ComponentPropsWithoutRef<"header">) {
  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-[#121212]/70 backdrop-blur-xl",
        className,
      )}
      {...props}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <a href="#" className="flex items-center gap-3 text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]">
          <span className="flex size-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10">
            <Award className="size-6" aria-hidden="true" />
          </span>
          <span className="sr-only">Africa Hall of Fame home</span>
        </a>
        <div className="hidden items-center gap-8 text-sm font-semibold text-zinc-100 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="transition-colors hover:text-[#F4D56A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {item}
            </a>
          ))}
        </div>
        <Button
          aria-label="Open navigation menu"
          size="icon"
          variant="ghost"
          className="text-white hover:bg-white/10 lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </nav>
    </header>
  );
}

function HeroContent({ className, children, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn("relative mx-auto flex min-h-screen w-full max-w-7xl items-end px-5 pb-16 pt-28 sm:px-8 lg:px-10", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function HeroMontage({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={fadeUp}
      aria-label="Cinematic montage of African excellence across science, arts, and leadership"
      className={cn("absolute inset-x-0 top-0 -z-10 mx-auto h-screen min-h-[680px] max-w-[1408px] overflow-hidden bg-[#121212]", className)}
      {...props}
    >
      <motion.div
        className="absolute inset-0 bg-[url('/hero-excellence-montage.png')] bg-cover bg-center"
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_38%,transparent_0%,rgba(18,18,18,0.14)_38%,rgba(18,18,18,0.82)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.22)_0%,rgba(18,18,18,0.08)_52%,#121212_100%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.82),rgba(18,18,18,0))]" />
    </motion.div>
  );
}

function HeroCountdownBadge({ className, ...props }: MotionElementProps<"aside">) {
  return (
    <motion.aside
      variants={fadeUp}
      aria-label="G.O.A.T. Awards countdown"
      className={cn(
        "absolute right-5 top-28 hidden items-center gap-3 border border-[#D4AF37]/25 bg-[#121212]/62 px-4 py-3 shadow-[0_0_34px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:flex lg:right-10",
        className,
      )}
      {...props}
    >
      <span className="text-4xl font-semibold leading-none text-[#F4D56A]">10</span>
      <span className="max-w-[11rem] text-xs font-semibold uppercase leading-4 text-white">
        Days to go until the G.O.A.T. Awards
      </span>
    </motion.aside>
  );
}

function HeroCopy({ className, children, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={staggerContainer}
      className={cn("mt-auto max-w-5xl text-left", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function HeroTitle({ className, children, ...props }: MotionElementProps<"h1">) {
  return (
    <motion.h1
      id="hero-heading"
      variants={fadeUp}
      className={cn("text-balance text-4xl font-black uppercase leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-7xl", className)}
      {...props}
    >
      {children}
    </motion.h1>
  );
}

function HeroKicker({ className, children, ...props }: MotionElementProps<"span">) {
  return (
    <motion.span
      variants={fadeUp}
      className={cn("mt-4 block text-balance text-4xl font-black leading-none tracking-normal text-[#D4AF37] sm:text-6xl lg:text-7xl", className)}
      {...props}
    >
      {children}
    </motion.span>
  );
}

function HeroDescription({ className, children, ...props }: MotionElementProps<"p">) {
  return (
    <motion.p
      variants={fadeUp}
      className={cn("mx-auto mt-6 max-w-3xl text-pretty text-lg leading-8 text-zinc-100 sm:text-xl", className)}
      {...props}
    >
      {children}
    </motion.p>
  );
}

function HeroActions({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn("mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row", className)}
      {...props}
    >
      <Button
        size="lg"
        className="h-14 min-w-56 border-[#D4AF37] bg-[#D4AF37] px-8 text-base font-black uppercase text-[#121212] shadow-[0_0_32px_rgba(212,175,55,0.42)] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
      >
        Nominate now
        <ChevronRight className="size-4" aria-hidden="true" />
      </Button>
    </motion.div>
  );
}

function HeroSection() {
  return (
    <HeroRoot>
      <HeroNav />
      <HeroContent>
        <HeroMontage />
        <HeroCountdownBadge />
        <HeroCopy>
          <HeroTitle className="sr-only">Africa Hall of Fame</HeroTitle>
          <HeroKicker className="max-w-4xl text-3xl sm:text-5xl lg:text-6xl">
            Science &amp; Innovation; Arts &amp; Culture
          </HeroKicker>
          <HeroDescription>
            Science &amp; Innovation | Business &amp; Leadership
          </HeroDescription>
          <HeroActions className="justify-start lg:absolute lg:bottom-28 lg:right-10 lg:mt-0" />
        </HeroCopy>
      </HeroContent>
    </HeroRoot>
  );
}

HeroSection.Root = HeroRoot;
HeroSection.Nav = HeroNav;
HeroSection.Content = HeroContent;
HeroSection.Montage = HeroMontage;
HeroSection.CountdownBadge = HeroCountdownBadge;
HeroSection.Copy = HeroCopy;
HeroSection.Title = HeroTitle;
HeroSection.Kicker = HeroKicker;
HeroSection.Description = HeroDescription;
HeroSection.Actions = HeroActions;

export default HeroSection;
