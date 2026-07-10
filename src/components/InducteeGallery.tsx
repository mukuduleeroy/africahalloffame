"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Leaf, Play, Search } from "lucide-react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fields = ["Science", "Arts", "Business", "Tech", "Finance", "Public Service", "All"];

const inductees = [
  {
    name: "Dr. Aris Thorne",
    image: "/inductees/aris-thorne.png",
    field: "AI Innovation",
    quote: "The future of Africa is coded by those who refuse to wait.",
    achievement: "Pioneered AI algorithms for agricultural efficiency",
    accent: "from-[#D4AF37]/45 via-[#192A3A] to-[#0B1016]",
    featured: true,
  },
  {
    name: "Amina Okonkwo",
    image: "/inductees/amina-okonkwo.png",
    field: "Cultural Preservation",
    quote: "Memory is infrastructure. We build with what we remember.",
    achievement: "Digitized 80,000 archival works across five regions",
    accent: "from-[#7B5E32]/55 via-[#1F1812] to-[#111111]",
  },
  {
    name: "Kofi Mensah",
    image: "/inductees/kofi-mensah.png",
    field: "Climate Enterprise",
    quote: "Innovation must be measured by the lives it steadies.",
    achievement: "Scaled clean-energy cold storage for rural markets",
    accent: "from-[#284B43]/55 via-[#10201D] to-[#0C1010]",
  },
  {
    name: "Dr. Nadia Selassie",
    image: "/inductees/nadia-selassie.png",
    field: "Medicine",
    quote: "Care is the continent's most powerful technology.",
    achievement: "Expanded mobile surgical access to remote communities",
    accent: "from-[#24475A]/55 via-[#111D28] to-[#0A0E13]",
  },
  {
    name: "Thabo Ndlovu",
    image: "/inductees/thabo-ndlovu.png",
    field: "Education Technology",
    quote: "A classroom can begin wherever signal and courage meet.",
    achievement: "Built adaptive learning tools in 12 local languages",
    accent: "from-[#3B3B67]/55 via-[#15162A] to-[#0B0B12]",
  },
  {
    name: "Mariam Diop",
    image: "/inductees/mariam-diop.png",
    field: "Finance",
    quote: "Access is not charity. It is economic architecture.",
    achievement: "Created inclusive credit rails for women-led ventures",
    accent: "from-[#5A4931]/55 via-[#1D1A14] to-[#111111]",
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
      aria-labelledby="inductee-gallery-heading"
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
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4AF37]">The archive</p>
      <h2
        id="inductee-gallery-heading"
        className="mt-3 text-balance text-4xl font-black uppercase leading-none tracking-normal sm:text-5xl"
      >
        Africa&apos;s Legends:
        <span className="block text-[#D4AF37]">All Inductees</span>
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-300">
        A cinematic archive built around impact, testimony, and the stories behind
        Africa&apos;s defining achievements.
      </p>
    </motion.div>
  );
}

function GalleryFilters({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn("mx-auto mt-10 flex max-w-5xl flex-col gap-4 lg:flex-row lg:items-center", className)}
      {...props}
    >
      <span className="text-sm font-semibold text-zinc-100">Field</span>
      <div className="flex flex-1 flex-wrap gap-2 border border-white/10 bg-white/[0.03] p-2">
        {fields.map((field) => (
          <button
            key={field}
            type="button"
            className={cn(
              "px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-[#D4AF37]/12 hover:text-[#F4D56A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]",
              field === "All" && "text-[#D4AF37]",
            )}
          >
            {field}
          </button>
        ))}
      </div>
      <label className="flex min-w-64 items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 focus-within:border-[#D4AF37]/60">
        <Search className="size-4 text-zinc-500" aria-hidden="true" />
        <span className="sr-only">Search inductees</span>
        <input
          type="search"
          placeholder="Search"
          className="w-full bg-transparent text-white outline-none placeholder:text-zinc-500"
        />
      </label>
    </motion.div>
  );
}

function PortraitCard({
  inductee,
  className,
}: {
  inductee: (typeof inductees)[number];
  className?: string;
}) {
  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "group relative min-h-[25rem] overflow-hidden border border-[#D4AF37]/22 bg-zinc-950 shadow-[0_18px_70px_rgba(0,0,0,0.35)]",
        inductee.featured && "lg:col-span-2 lg:min-h-[34rem]",
        className,
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br", inductee.accent)} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.22),transparent_18%),linear-gradient(to_bottom,transparent_20%,rgba(0,0,0,0.76)_78%)]" />
      <motion.div
        layoutId={`inductee-image-${inductee.name}`}
        className="absolute left-1/2 top-24 -translate-x-1/2"
      >
        <Image
          src={inductee.image}
          alt={inductee.name}
          width={144}
          height={144}
          className="size-36 rounded-full border border-white/10 object-cover object-top shadow-2xl transition-transform duration-500 group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute left-5 top-5 inline-flex items-center gap-2 border border-white/10 bg-black/25 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F4D56A] backdrop-blur-md">
        <Leaf className="size-3.5" aria-hidden="true" />
        {inductee.field}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_bottom,rgba(212,175,55,0.68),rgba(18,18,18,0.86)_34%,rgba(18,18,18,0.97))] p-5">
        <h3 className="text-2xl font-black leading-tight text-white">{inductee.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#F4D56A]">{inductee.achievement}</p>
        <blockquote className="mt-4 border-l border-[#D4AF37]/55 pl-4 text-sm leading-6 text-zinc-100">
          &quot;{inductee.quote}&quot;
        </blockquote>
        <div className="mt-5 flex items-center gap-3">
          <Button
            size="sm"
            className="border-[#D4AF37] bg-[#D4AF37] text-[#121212] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
          >
            Read full story
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Button>
          <a
            href="#"
            aria-label={`Watch ${inductee.name}'s feature video on YouTube`}
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#F4D56A] transition-colors hover:bg-[#D4AF37] hover:text-[#121212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Play className="size-4 fill-current" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function GalleryGrid({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div
      variants={staggerContainer}
      className={cn("mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}
      {...props}
    >
      {inductees.map((inductee) => (
        <PortraitCard key={inductee.name} inductee={inductee} />
      ))}
    </motion.div>
  );
}

export default function InducteeGallery() {
  return (
    <GalleryRoot>
      <GalleryHeader />
      <GalleryFilters />
      <GalleryGrid />
    </GalleryRoot>
  );
}

InducteeGallery.Root = GalleryRoot;
InducteeGallery.Header = GalleryHeader;
InducteeGallery.Filters = GalleryFilters;
InducteeGallery.Grid = GalleryGrid;
