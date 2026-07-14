"use client";

import type { ReactNode } from "react";
import { Cpu, Feather, Gavel, type LucideIcon } from "lucide-react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import { cn } from "@/lib/utils";

const architects = [
  {
    title: "The Visionary",
    category: "Literature & The Arts",
    description:
      "For the master storytellers who chronicle our past, define our present, and dream our future into being.",
    icon: Feather,
  },
  {
    title: "The Statesman",
    category: "Social Justice & Governance",
    description:
      "For the courageous leaders who champion equity, forge unity, and build institutions for a just society.",
    icon: Gavel,
  },
  {
    title: "The Innovator",
    category: "Science & Technology",
    description:
      "For the brilliant minds who harness technology to solve our greatest challenges and propel the continent forward.",
    icon: Cpu,
  },
];

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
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
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

type MotionElementProps<T extends keyof HTMLElementTagNameMap> = Omit<
  HTMLMotionProps<T>,
  "children"
> & {
  children?: ReactNode;
};

function GalleryRoot({ className, children, ...props }: MotionElementProps<"section">) {
  return (
    <motion.section
      id="inductees"
      aria-labelledby="legacy-architects-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={staggerContainer}
      className={cn(
        "relative isolate overflow-hidden bg-[#121212] px-5 py-24 text-white sm:px-8 lg:px-10",
        "before:absolute before:inset-0 before:-z-20 before:bg-[radial-gradient(circle_at_82%_14%,rgba(212,175,55,0.13),transparent_22%),radial-gradient(circle_at_12%_62%,rgba(24,54,85,0.44),transparent_26%),linear-gradient(180deg,#121212,#0B1018_48%,#121212)]",
        className,
      )}
      {...props}
    >
      {children}
    </motion.section>
  );
}

function GalleryHeader({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn("mx-auto max-w-4xl text-center", className)} {...props}>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
        HONORING THE TITANS
      </p>
      <h2
        id="legacy-architects-heading"
        className="mt-3 text-balance text-4xl font-black uppercase leading-none tracking-normal sm:text-5xl"
      >
        Legacy Architects
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-300">
        Three special honors reserved for those whose lifetime contributions have fundamentally
        shaped their fields and inspired a continent. These are examples only.
      </p>
    </motion.div>
  );
}

function ArchitectCard({
  architect,
  className,
}: {
  architect: (typeof architects)[number];
  className?: string;
}) {
  const Icon = architect.icon;
  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "relative flex h-full flex-col items-center justify-center overflow-hidden border border-[#D4AF37]/30 bg-black/30 p-8 text-center shadow-2xl backdrop-blur-lg",
        className,
      )}
    >
      <div className="absolute right-2 top-2 rounded-full border border-amber-200/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
        {architect.category}
      </div>
      <div className="flex-grow-0">
        <Icon className="mx-auto size-12 text-white/70" />
        <h3 className="mt-4 text-2xl font-black uppercase text-[#D4AF37]">{architect.title}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-white">
          {architect.category}
        </p>
      </div>
      <p className="mt-4 flex-grow text-pretty text-zinc-300">{architect.description}</p>
    </motion.div>
  );
}

function ArchitectGrid({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={staggerContainer}
      className={cn("mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-3", className)}
      {...props}
    >
      {architects.map((architect) => (
        <ArchitectCard key={architect.title} architect={architect} />
      ))}
    </motion.div>
  );
}

function SelectionProcessLink({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn("mt-12 text-center", className)} {...props}>
      <a
        href="#"
        className="text-sm font-semibold text-[#D4AF37] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
      >
        Learn More About the Selection Process
      </a>
    </motion.div>
  );
}

export default function InducteeGallery() {
  return (
    <GalleryRoot>
      <GalleryHeader />
      <ArchitectGrid />
      <SelectionProcessLink />
    </GalleryRoot>
  );
}

InducteeGallery.Root = GalleryRoot;
InducteeGallery.Header = GalleryHeader;
InducteeGallery.ArchitectGrid = ArchitectGrid;
InducteeGallery.SelectionLink = SelectionProcessLink;
