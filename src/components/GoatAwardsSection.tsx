"use client";

import type { ReactNode } from "react";
import {
  BadgeCheck,
  BottleWine,
  ChevronRight,
  Clapperboard,
  Crown,
  MonitorPlay,
  Presentation,
  Sofa,
  Sparkles,
  Spotlight,
} from "lucide-react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const packages = [
  {
    name: "General",
    price: "$250",
    description: "Full event access, 3-course meal, and business exchange zone.",
    features: [
      { label: "Reserved seat", icon: Sofa },
      { label: "Access badge", icon: BadgeCheck },
    ],
  },
  {
    name: "VIP",
    price: "$500",
    description: "VIP seating, media spotlight, on-screen advertorial, and event magazine feature.",
    features: [
      { label: "On-screen advertorial", icon: MonitorPlay },
      { label: "Media spotlight", icon: Clapperboard },
    ],
  },
  {
    name: "VVIP",
    price: "$1000",
    description:
      "Main stage marketing slot, dedicated TV crew interview, champagne table service, and front row seating.",
    features: [
      { label: "Main stage marketing slot", icon: Presentation },
      { label: "Champagne table service", icon: BottleWine },
    ],
    premium: true,
  },
];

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

function AwardsRoot({ className, children, ...props }: MotionElementProps<"section">) {
  return (
    <motion.section
      id="goat-awards"
      aria-labelledby="goat-awards-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={staggerContainer}
      className={cn(
        "relative isolate overflow-hidden bg-[#121212] px-5 py-24 text-white sm:px-8 lg:px-10",
        "before:absolute before:inset-0 before:-z-30 before:bg-[radial-gradient(circle_at_76%_48%,rgba(212,175,55,0.2),transparent_28%),radial-gradient(circle_at_24%_14%,rgba(24,54,85,0.54),transparent_26%),linear-gradient(140deg,#121212_0%,#0B1018_46%,#090909_100%)]",
        className,
      )}
      {...props}
    >
      {children}
    </motion.section>
  );
}

function GalaBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/goat-awards-ballroom.png')] bg-cover bg-center opacity-75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(212,175,55,0.18),transparent_26%),linear-gradient(90deg,rgba(18,18,18,0.96)_0%,rgba(18,18,18,0.76)_34%,rgba(18,18,18,0.34)_68%,rgba(18,18,18,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(18,18,18,0.78),rgba(18,18,18,0.24)_36%,#121212_100%)]" />
      <div className="absolute left-[16%] top-16 h-[48rem] w-24 rotate-[-18deg] bg-[linear-gradient(to_bottom,rgba(244,213,106,0.18),transparent_78%)] blur-xl" />
      <div className="absolute right-[24%] top-12 h-[50rem] w-28 rotate-[18deg] bg-[linear-gradient(to_bottom,rgba(244,213,106,0.22),transparent_78%)] blur-xl" />
      <div className="absolute bottom-24 right-20 hidden size-24 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-black/35 text-[#D4AF37] backdrop-blur-md lg:flex">
        <Crown className="size-11" />
      </div>
    </div>
  );
}

function AwardsHeader({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn("mx-auto max-w-4xl text-center", className)} {...props}>
      <p className="inline-flex items-center gap-2 border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.24em] text-[#F4D56A]">
        <Sparkles className="size-3.5" aria-hidden="true" />
        Cape Town | CTICC | July 18
      </p>
      <h2
        id="goat-awards-heading"
        className="mt-5 text-balance text-4xl font-black uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl"
      >
        The G.O.A.T. Awards:
        <span className="block text-[#D4AF37]">Greatest of All Time.</span>
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-8 text-zinc-100">
        Join us in honoring Africa&apos;s living legends and inducting the ultimate
        icon at an exclusive gala experience.
      </p>
    </motion.div>
  );
}

function EventCountdown({ className, ...props }: MotionElementProps<"div">) {
  const time = [
    ["10", "Days"],
    ["18", "Hours"],
    ["34", "Minutes"],
    ["22", "Seconds"],
  ];

  return (
    <motion.div
      variants={fadeUp}
      aria-label="Countdown to the G.O.A.T. Awards"
      className={cn("mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-5 sm:gap-8", className)}
      {...props}
    >
      {time.map(([value, label]) => (
        <div key={label} className="min-w-20 text-center">
          <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">{value}</div>
          <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">{label}</div>
        </div>
      ))}
    </motion.div>
  );
}

function PackageCard({ item }: { item: (typeof packages)[number] }) {
  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "relative overflow-hidden border border-[#D4AF37]/24 bg-[#121212]/66 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.34)] backdrop-blur-xl",
        item.premium && "border-[#D4AF37]/55 bg-[#1B1710]/78 shadow-[0_0_50px_rgba(212,175,55,0.18)]",
      )}
    >
      {item.premium ? (
        <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#F4D56A]">
          <Spotlight className="size-3.5" aria-hidden="true" />
          Premium
        </div>
      ) : null}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="grid grid-cols-2 gap-3 sm:w-36">
          {item.features.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex aspect-square items-center justify-center border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F4D56A]"
              title={label}
            >
              <Icon className="size-7" aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-black uppercase leading-tight text-[#F4D56A]">
            {item.name} Package <span className="text-white">({item.price})</span>
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-100">{item.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.features.map(({ label }) => (
              <li key={label} className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-zinc-200">
                {label}
              </li>
            ))}
          </ul>
        </div>
        <Button
          size="lg"
          className={cn(
            "h-11 min-w-36 border-[#D4AF37] bg-[#D4AF37] text-[#121212] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70",
            item.premium && "shadow-[0_0_28px_rgba(212,175,55,0.38)]",
          )}
        >
          Select {item.name}
        </Button>
      </div>
    </motion.article>
  );
}

function PackageStack({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={staggerContainer}
      className={cn("mx-auto mt-9 grid max-w-4xl gap-4", className)}
      {...props}
    >
      {packages.map((item) => (
        <PackageCard key={item.name} item={item} />
      ))}
    </motion.div>
  );
}

function FinalCta({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn("mt-10 text-center", className)} {...props}>
      <Button
        size="lg"
        className="h-14 min-w-72 border-[#D4AF37] bg-[#D4AF37] px-9 text-base font-black uppercase text-[#121212] shadow-[0_0_44px_rgba(212,175,55,0.48)] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
      >
        Secure your seat
        <ChevronRight className="size-5" aria-hidden="true" />
      </Button>
    </motion.div>
  );
}

export default function GoatAwardsSection() {
  return (
    <AwardsRoot>
      <GalaBackdrop />
      <AwardsHeader />
      <EventCountdown />
      <PackageStack />
      <FinalCta />
    </AwardsRoot>
  );
}

GoatAwardsSection.Root = AwardsRoot;
GoatAwardsSection.Header = AwardsHeader;
GoatAwardsSection.Countdown = EventCountdown;
GoatAwardsSection.PackageStack = PackageStack;
GoatAwardsSection.FinalCta = FinalCta;
