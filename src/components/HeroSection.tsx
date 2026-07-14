"use client";

import { useState, useEffect, type ComponentPropsWithoutRef, type ReactNode } from "react";
import Image from "next/image";
import { ChevronRight, Menu } from "lucide-react";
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
        <a href="#" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]">
          <Image
            src="/halloffame-logo.png"
            alt="Africa Hall of Fame"
            width={72}
            height={72}
            priority
            loading="eager"
            className="h-14 w-auto object-contain"
            style={{ width: "auto", height: "3.5rem" }}
          />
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
      className={cn("relative mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-5 pb-24 pt-28 sm:px-8 lg:px-10", className)}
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
      className={cn("absolute inset-x-0 top-20 -z-10 mx-auto h-[68vh] min-h-[520px] max-w-[1176px] overflow-hidden bg-[#121212]", className)}
      {...props}
    >
      <motion.div
        className="absolute inset-0 bg-[url('/hero-excellence-montage.png')] bg-cover bg-center"
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(18,18,18,0.08),rgba(18,18,18,0.34)_50%,rgba(18,18,18,0.84)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.04)_0%,rgba(18,18,18,0.18)_58%,#121212_100%)]" />
    </motion.div>
  );
}

function HeroCountdownBadge({ className, ...props }: MotionElementProps<"aside">) {
  const [isClient, setIsClient] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const calculateDays = () => {
      const difference = +new Date("2026-08-08T00:00:00") - +new Date();
      if (difference > 0) {
        setDaysLeft(Math.floor(difference / (1000 * 60 * 60 * 24)));
      } else {
        setDaysLeft(0);
      }
    };

    const readyTimer = window.setTimeout(() => {
      setIsClient(true);
      calculateDays();
    }, 0);

    const timer = window.setInterval(calculateDays, 1000);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <motion.aside
      variants={fadeUp}
      aria-label="G.O.A.T. Awards countdown"
      className={cn(
        "absolute right-5 top-[7.4rem] hidden items-center gap-3 border border-white/15 bg-[#121212]/50 px-4 py-3 shadow-[0_0_34px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:flex lg:right-10",
        className,
      )}
      {...props}
    >
      <span className="text-4xl font-semibold leading-none text-[#F4D56A]">
        {isClient && daysLeft !== null ? String(daysLeft).padStart(2, "0") : "10"}
      </span>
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
      className={cn("mx-auto mt-10 max-w-5xl text-center", className)}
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
        className="h-12 min-w-64 border-[#D4AF37] bg-[#D4AF37] px-7 text-sm font-black uppercase text-[#121212] shadow-[0_0_32px_rgba(212,175,55,0.42)] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
      >
        Call for nominations
        <ChevronRight className="size-4" aria-hidden="true" />
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="h-12 min-w-52 border-[#D4AF37]/45 bg-[#121212]/35 px-7 text-sm font-black uppercase text-[#F4D56A] hover:border-[#D4AF37] hover:bg-[#D4AF37]/12 hover:text-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
      >
        Vote for the G.O.A.T.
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
          <HeroTitle>Africa Hall of Fame:</HeroTitle>
          <HeroKicker>Uniting Africa&apos;s Great Minds.</HeroKicker>
          <HeroDescription>
            Celebrating the game-changers, innovators, and legends shaping our
            continent&apos;s future.
          </HeroDescription>
          <HeroActions />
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
