"use client";

import { useState, useEffect, type ReactNode } from "react";
import Image from "next/image";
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
import { Dialog } from "@base-ui/react/dialog";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const packages = [
  {
    name: "General",
    price: "$250",
    shortDescription: "Ideal for individuals wanting the full awards night experience.",
    description:
      "Your Experience Includes: Full event access, a 3-course gourmet meal, brand exposure, a business exchange zone, dedicated waiter service, and a magazine feature.",
    features: [
      { label: "Full Event Access", icon: BadgeCheck },
      { label: "3-Course Gourmet Meal", icon: BottleWine },
      { label: "Brand Exposure", icon: Presentation },
      { label: "Business Exchange Zone", icon: Sparkles },
      { label: "Dedicated Waiter Service", icon: Sofa },
      { label: "Magazine Feature", icon: Clapperboard },
    ],
  },
  {
    name: "VIP",
    price: "$500",
    shortDescription: "For professionals seeking networking and media opportunities.",
    description:
      "Includes EVERYTHING in General, PLUS: VIP reserved seating, a media spotlight, a feature in the event magazine, and an on-screen advertorial.",
    features: [
      { label: "VIP Reserved Seating", icon: Sofa },
      { label: "Media Spotlight", icon: Clapperboard },
      { label: "Feature in the Africa Hall of Fame magazine", icon: MonitorPlay },
      { label: "On-screen advertorial", icon: MonitorPlay },
    ],
  },
  {
    name: "VVIP",
    price: "$1000",
    shortDescription: "The ultimate package for maximum brand visibility and exclusive access.",
    description:
      "Includes EVERYTHING in General & VIP, PLUS: A 3-5 minute live marketing slot, ultimate media coverage, a special on-stage mention, champagne table service, VVIP front row seating, and a mini-documentary feature.",
    features: [
      { label: "3-5 Min Live Marketing Slot", icon: Presentation },
      { label: "Ultimate Media Coverage", icon: Clapperboard },
      { label: "Special On-Stage Mention", icon: Spotlight },
      { label: "Champagne table service", icon: BottleWine },
      { label: "VVIP Front Row Seating", icon: Crown },
      { label: "Mini-Documentary Feature", icon: MonitorPlay },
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
      <div className="absolute bottom-24 right-20 hidden size-24 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-black/35 backdrop-blur-md lg:flex">
        <Image
          src="/halloffame-logo.png"
          alt="Africa Hall of Fame"
          width={80}
          height={80}
          className="object-contain"
        />
      </div>
    </div>
  );
}

function AwardsHeader({ className, ...props }: MotionElementProps<"div">) {
  return (
    <motion.div variants={fadeUp} className={cn("mx-auto max-w-4xl text-center", className)} {...props}>
      <p className="inline-flex items-center gap-2 border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.24em] text-[#F4D56A]">
        <Sparkles className="size-3.5" aria-hidden="true" />
        Rainbow towers | HICC | August 8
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
  const [isClient, setIsClient] = useState(false);

  const calculateTimeLeft = () => {
    const difference = +new Date("2026-08-08T00:00:00") - +new Date();
    let timeLeft: { [key: string]: number } = {};

    if (difference > 0) {
      timeLeft = {
        Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Minutes: Math.floor((difference / 1000 / 60) % 60),
        Seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timerComponents = Object.entries(timeLeft);

  return (
    <motion.div
      variants={fadeUp}
      aria-label="Countdown to the G.O.A.T. Awards"
      className={cn("mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-5 sm:gap-8", className)}
      {...props}
    >
      {isClient && timerComponents.length > 0 ? (
        timerComponents.map(([label, value]) => (
          <div key={label} className="min-w-20 text-center">
            <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">
              {String(value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">{label}</div>
          </div>
        ))
      ) : (
        isClient ? (
          <span className="text-xl font-bold text-zinc-100">The G.O.A.T. Awards have begun!</span>
        ) : (
          <>
            <div className="min-w-20 text-center">
              <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">--</div>
              <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">Days</div>
            </div>
            <div className="min-w-20 text-center">
              <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">--</div>
              <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">Hours</div>
            </div>
            <div className="min-w-20 text-center">
              <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">--</div>
              <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">Minutes</div>
            </div>
            <div className="min-w-20 text-center">
              <div className="text-4xl font-black leading-none text-[#F4D56A] sm:text-5xl">--</div>
              <div className="mt-2 text-xs font-semibold uppercase text-zinc-100">Seconds</div>
            </div>
          </>
        )
      )}
    </motion.div>
  );
}

function PackageCard({
  item,
  onSelect,
}: {
  item: (typeof packages)[number];
  onSelect: () => void;
}) {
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
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-black uppercase leading-tight text-[#F4D56A]">
            {item.name} Package
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-100">{item.shortDescription}</p>
        </div>
        <Button
          size="lg"
          onClick={onSelect}
          className={cn(
            "h-11 w-full flex-shrink-0 border-[#D4AF37] bg-[#D4AF37] text-[#121212] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70 sm:w-auto sm:min-w-36",
            item.premium && "shadow-[0_0_28px_rgba(212,175,55,0.38)]",
          )}
        >
          Select {item.name}
        </Button>
      </div>
    </motion.article>
  );
}

function PackageStack({
  className,
  onPackageSelect,
  ...props
}: MotionElementProps<"div"> & {
  onPackageSelect: (pkg: (typeof packages)[number]) => void;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      className={cn("mx-auto mt-9 grid max-w-4xl gap-4", className)}
      {...props}
    >
      {packages.map((item) => (
        <PackageCard key={item.name} item={item} onSelect={() => onPackageSelect(item)} />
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
  const [selectedPackage, setSelectedPackage] = useState<(typeof packages)[number] | null>(null);

  return (
    <AwardsRoot>
      <GalaBackdrop />
      <AwardsHeader />
      <EventCountdown />
      <PackageStack onPackageSelect={setSelectedPackage} />
      <FinalCta />

      <Dialog.Root open={!!selectedPackage} onOpenChange={(open) => !open && setSelectedPackage(null)}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed left-1/2 top-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 border border-[#D4AF37]/40 bg-[#181511] p-6 text-white shadow-2xl shadow-black/50 transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            {selectedPackage && (
              <>
                <Dialog.Title className="text-2xl font-black uppercase leading-tight text-[#F4D56A]">
                  {selectedPackage.name} Package{" "}
                  <span className="text-white">({selectedPackage.price})</span>
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-base leading-7 text-zinc-300">
                  {selectedPackage.description}
                </Dialog.Description>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {selectedPackage.features.map(({ label }) => (
                    <li
                      key={label}
                      className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-zinc-200"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col-reverse justify-end gap-4 sm:flex-row">
                  <Dialog.Close className="h-12 min-w-40 border-[#D4AF37]/45 bg-[#121212]/35 px-7 text-sm font-black uppercase text-[#F4D56A] hover:border-[#D4AF37] hover:bg-[#D4AF37]/12 hover:text-[#F4D56A] focus-visible:ring-[#D4AF37]/70">
                    Cancel
                  </Dialog.Close>
                  <Button
                    size="lg"
                    className="h-12 min-w-48 border-[#D4AF37] bg-[#D4AF37] px-7 text-sm font-black uppercase text-[#121212] shadow-[0_0_32px_rgba(212,175,55,0.42)] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
                  >
                    Proceed to Payment
                  </Button>
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </AwardsRoot>
  );
}

GoatAwardsSection.Root = AwardsRoot;
GoatAwardsSection.Header = AwardsHeader;
GoatAwardsSection.Countdown = EventCountdown;
GoatAwardsSection.PackageStack = PackageStack;
GoatAwardsSection.FinalCta = FinalCta;
