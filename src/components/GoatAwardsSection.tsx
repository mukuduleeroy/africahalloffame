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
    priceValue: 250,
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
    priceValue: 500,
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
    priceValue: 1000,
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
          loading="eager"
          className="object-contain"
          style={{ width: "5rem", height: "5rem" }}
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
    const readyTimer = window.setTimeout(() => {
      setIsClient(true);
      setTimeLeft(calculateTimeLeft());
    }, 0);

    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearInterval(timer);
    };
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

const WhatsApp = (props: React.ComponentProps<"svg">) => (
  <svg viewBox="0 0 32 32" fill="currentColor" stroke="none" {...props}>
    <path d="M19.11 17.205c-.372 0-1.088 1.39-1.088 1.39s-.223.465-.335.465c-.112 0-.335-.149-.335-.149s-1.533-1.28-2.27-2.133c-.737-.853-1.21-1.878-1.21-1.878s-.112-.223-.112-.465c0-.241.223-.465.223-.465s.447-.577.67-.897c.223-.319.447-.638.223-.957c-.223-.319-1.088-2.64-1.088-2.64s-.223-.223-.447-.223c-.223 0-1.12.111-1.12.111s-.447.111-.67.465c-.223.354-.67.957-.67 1.591c0 .638.67 1.912.67 1.912s1.12 2.527 3.353 4.358c2.23 1.83 3.353 2.64 3.353 2.64s.447.223.67.223c.223 0 .897-.957.897-.957s.223-.224.223-.465c0-.241-.112-.465-.112-.465zM16 4.499c-6.345 0-11.5 5.155-11.5 11.501c0 2.016.52 3.914 1.438 5.597L4 27.5l5.996-1.562c1.613.812 3.414 1.263 5.254 1.263c6.345 0 11.5-5.155 11.5-11.501S22.345 4.499 16 4.499zM16 25.5c-1.84 0-3.583-.48-5.094-1.355l-.36-.214l-3.78.987l.998-3.693l-.233-.373c-.958-1.525-1.52-3.35-1.52-5.25c0-5.24 4.26-9.5 9.5-9.5s9.5 4.26 9.5 9.5c0 5.24-4.26 9.5-9.5 9.5z" />
  </svg>
);

function PackageDetailsView({
  pack,
  onProceed,
  onCancel,
}: {
  pack: (typeof packages)[number];
  onProceed: () => void;
  onCancel: () => void;
}) {
  return (
    <>
      <Dialog.Title className="text-2xl font-black uppercase leading-tight text-[#F4D56A]">
        {pack.name} Package <span className="text-white">({pack.price})</span>
      </Dialog.Title>
      <Dialog.Description className="mt-2 text-base leading-7 text-zinc-300">
        {pack.description}
      </Dialog.Description>
      <ul className="mt-4 flex flex-wrap gap-2">
        {pack.features.map(({ label }) => (
          <li
            key={label}
            className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-zinc-200"
          >
            {label}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col-reverse justify-end gap-4 sm:flex-row">
        <Dialog.Close
          onClick={onCancel}
          className="h-12 min-w-40 rounded-md border border-[#D4AF37]/45 bg-[#121212]/35 px-7 text-sm font-black uppercase text-[#F4D56A] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70"
        >
          Cancel
        </Dialog.Close>
        <Button
          size="lg"
          onClick={onProceed}
          className="h-12 min-w-48 rounded-md border-[#D4AF37] bg-[#D4AF37] px-7 text-sm font-black uppercase text-[#121212] shadow-[0_0_32px_rgba(212,175,55,0.42)] hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
        >
          Proceed to Payment
        </Button>
      </div>
    </>
  );
}

const paymentMethods = [
  {
    name: "EcoCash",
    icon: "/ecocash-logo.png",
    description: "Mobile money prompt sent to your EcoCash number.",
  },
  {
    name: "Innbucks",
    icon: "/innbucks-logo.png",
    description: "Pay using your Innbucks wallet.",
  },
  {
    name: "Visa",
    icon: "/visa-logo.png",
    description: "Secure card checkout hosted by Paynow.",
  },
  {
    name: "Zimswitch",
    icon: "/zimswitch-logo.jpg",
    description: "Pay directly from your bank account.",
  },
  {
    name: "Mastercard",
    icon: "/Mastercard-Logo.png",
    description: "Secure card checkout hosted by Paynow.",
  },
];

function PaymentMethodSelectionView({
  pack,
  onProceed,
  onBack,
  selectedMethod,
  setSelectedMethod,
  identifier,
  setIdentifier,
}: {
  pack: (typeof packages)[number];
  onProceed: () => void;
  onBack: () => void;
  selectedMethod: string | null;
  setSelectedMethod: (method: string) => void;
  identifier: string;
  setIdentifier: (id: string) => void;
}) {
  return (
    <div className="text-center text-zinc-800">
      <Image
        src="/halloffame-logo.png"
        alt="Africa Hall of Fame"
        width={64}
        height={64}
        loading="eager"
        className="mx-auto h-16 w-auto object-contain"
        style={{ width: "auto", height: "4rem" }}
      />
      <Dialog.Title className="mt-3 text-lg font-black uppercase tracking-wide text-zinc-900 sm:mt-4 sm:text-xl">
        Select Your Payment Method
      </Dialog.Title>
      <div className="my-5 grid grid-cols-2 gap-3 sm:my-6 md:grid-cols-3">
        {paymentMethods.map((method) => {
          const isSelected = selectedMethod === method.name;
          return (
            <button
              key={method.name}
              onClick={() => setSelectedMethod(method.name)}
              className={cn(
                "flex min-h-36 flex-col rounded-lg border-2 p-3 text-left transition-all sm:min-h-40 sm:p-4",
                isSelected
                  ? "border-[#D4AF37] bg-amber-50"
                  : "border-zinc-200 bg-white hover:border-zinc-400",
              )}
            >
              <Image
                src={method.icon}
                alt={method.name}
                width={120}
                height={30}
                className={cn(
                  "h-6 w-auto object-contain",
                  (method.name === "EcoCash" ||
                    method.name === "Visa" ||
                    method.name === "Innbucks") &&
                    "h-7 sm:h-8",
                )}
                style={{
                  width: "auto",
                  height:
                    method.name === "EcoCash" ||
                    method.name === "Visa" ||
                    method.name === "Innbucks"
                      ? "clamp(1.75rem, 7vw, 2rem)"
                      : "1.5rem",
                }}
              />
              <h3 className="mt-3 text-sm font-bold leading-5 text-zinc-900">{method.name}</h3>
              <p className="mt-1 text-xs leading-4 text-zinc-500">{method.description}</p>
            </button>
          );
        })}
      </div>
      <div className="space-y-4 text-left">
        <label htmlFor="payment-identifier" className="text-xs font-bold uppercase text-zinc-500">
          Enter Your Phone/Card Number
        </label>
        <input
          id="payment-identifier"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-800 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
          placeholder="e.g., 0771234567"
        />
        <p className="text-sm">
          <span className="font-bold">Package:</span> {pack.name} ({pack.price})
        </p>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:mt-8 sm:flex-row sm:gap-4">
        <button
          onClick={onBack}
          className="flex h-12 w-full items-center justify-center rounded-md border border-zinc-300 bg-transparent px-5 text-sm font-black uppercase text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 sm:w-auto sm:px-7"
        >
          Back
        </button>
        <Button
          size="lg"
          onClick={onProceed}
          disabled={!identifier || !selectedMethod}
          className="h-12 w-full flex-1 rounded-md border-[#D4AF37] bg-[#D4AF37] px-5 text-sm font-black uppercase text-[#121212] shadow-sm hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70 disabled:cursor-not-allowed disabled:opacity-50 sm:px-7"
        >
          Proceed to Confirmation
        </Button>
      </div>
    </div>
  );
}

function PaymentConfirmationView({
  pack,
  method,
  identifier,
  onBack,
}: {
  pack: (typeof packages)[number];
  method: string | null;
  identifier: string;
  onBack: () => void;
}) {
  return (
    <div className="text-zinc-800">
      <Image
        src="/halloffame-logo.png"
        alt="Africa Hall of Fame"
        width={64}
        height={64}
        loading="eager"
        className="mx-auto h-16 w-auto object-contain"
        style={{ width: "auto", height: "4rem" }}
      />
      <Dialog.Title className="mt-2 text-center text-lg font-bold uppercase text-zinc-600">
        Africa&apos;s G.O.A.T. Awards | Secure Your Seat
      </Dialog.Title>
      <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50/50 p-6">
        <h3 className="text-center text-xl font-black uppercase text-zinc-900">
          Payment Confirmation
        </h3>
        <div className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500">Paying:</span>
            <span className="font-bold">Securing Your Seat</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Package:</span>
            <span className="font-bold">{pack.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Unit Price:</span>
            <span className="font-bold">{pack.price}</span>
          </div>
          <div className="flex justify-between border-t border-zinc-200 pt-2 text-base">
            <span className="font-black">TOTAL:</span>
            <span className="font-black">{pack.price}</span>
          </div>
        </div>
        <div className="mt-6 space-y-2 border-t border-zinc-200 pt-4">
          <p className="text-xs font-bold uppercase text-zinc-500">Selected Method</p>
          <p className="font-bold text-zinc-900">{method}</p>
          <p className="text-xs font-bold uppercase text-zinc-500">{method} Phone Number</p>
          <p className="font-mono font-bold text-zinc-900">{identifier}</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={onBack}
          className="flex h-12 items-center justify-center rounded-md border border-zinc-300 bg-transparent px-7 text-sm font-black uppercase text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
        >
          Cancel & Change Method
        </button>
        <Button
          size="lg"
          className="h-12 rounded-md border-[#D4AF37] bg-[#D4AF37] px-7 text-sm font-black uppercase text-[#121212] shadow-sm hover:bg-[#F4D56A] focus-visible:ring-[#D4AF37]/70"
        >
          Confirm & Pay {pack.price}
        </Button>
      </div>
      <p className="mt-8 text-center text-xs text-zinc-400">
        &copy; {new Date().getFullYear()} - Africa Hall of Fame. All rights reserved.
      </p>
    </div>
  );
}

export default function GoatAwardsSection() {
  const [selectedPackage, setSelectedPackage] = useState<(typeof packages)[number] | null>(null);
  const [paymentStep, setPaymentStep] = useState<"details" | "method" | "confirmation">("details");
  const [selectedMethod, setSelectedMethod] = useState<string | null>("EcoCash");
  const [identifier, setIdentifier] = useState("");

  const handlePackageSelect = (pkg: (typeof packages)[number]) => {
    setSelectedPackage(pkg);
    setPaymentStep("details");
  };

  const handleCloseDialog = () => {
    setSelectedPackage(null);
    // Delay state reset to allow for exit animation
    setTimeout(() => {
      setPaymentStep("details");
      setSelectedMethod("EcoCash");
      setIdentifier("");
    }, 200);
  };

  return (
    <AwardsRoot>
      <GalaBackdrop />
      <AwardsHeader />
      <EventCountdown />
      <PackageStack onPackageSelect={handlePackageSelect} />
      <FinalCta />

      <Dialog.Root open={!!selectedPackage} onOpenChange={(open) => !open && handleCloseDialog()}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 bg-stone-800/70 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup
            className={cn(
              "fixed left-1/2 top-1/2 max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg p-4 shadow-2xl shadow-black/50 transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 sm:w-[calc(100vw-2rem)] sm:p-6",
              paymentStep === "details"
                ? "border border-[#D4AF37]/40 bg-[#181511] text-white"
                : "border-2 border-[#D4AF37] bg-white text-zinc-800",
            )}
          >
            {selectedPackage && (
              <div className="relative">
                {paymentStep === "details" && (
                  <PackageDetailsView
                    pack={selectedPackage}
                    onProceed={() => setPaymentStep("method")}
                    onCancel={handleCloseDialog}
                  />
                )}
                {paymentStep === "method" && (
                  <PaymentMethodSelectionView
                    pack={selectedPackage}
                    onProceed={() => setPaymentStep("confirmation")}
                    onBack={() => setPaymentStep("details")}
                    selectedMethod={selectedMethod}
                    setSelectedMethod={setSelectedMethod}
                    identifier={identifier}
                    setIdentifier={setIdentifier}
                  />
                )}
                {paymentStep === "confirmation" && (
                  <PaymentConfirmationView
                    pack={selectedPackage}
                    method={selectedMethod}
                    identifier={identifier}
                    onBack={() => setPaymentStep("method")}
                  />
                )}
                {(paymentStep === "method" || paymentStep === "confirmation") && (
                  <a
                    href="#"
                    aria-label="Contact support on WhatsApp"
                    className="absolute -bottom-20 right-0 z-20 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
                  >
                    <WhatsApp className="size-6" />
                  </a>
                )}
              </div>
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
