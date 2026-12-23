"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UserRoundPlus, Search, Heart, Users } from "lucide-react";

const steps = [
  {
    icon: UserRoundPlus,
    title: "1. Join as a Donor",
    description: (
      <>
        Create an account and
        <br />
        complete your profile.
      </>
    ),
  },
  {
    icon: Search,
    title: "2. Find or Request Blood",
    description: (
      <>
        Search for donors or
        <br />
        create a blood request.
      </>
    ),
  },
  {
    icon: Heart,
    title: "3. Connect & Donate",
    description: (
      <>
        Get in touch, coordinate
        <br />
        the donation.
      </>
    ),
  },
  {
    icon: Users,
    title: "4. Save a Life",
    description: (
      <>
        Your small effort can
        <br />
        bring a big change.
      </>
    ),
  },
];

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.18,
      },
    },
  };

  const stepVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-10 sm:px-8 md:py-12">
      <div className="mx-auto w-full max-w-[1120px]">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10 text-center"
        >
          <h2 className="text-[25px] font-extrabold leading-tight tracking-[-0.7px] text-[#151C28] sm:text-[27px]">
            How <span className="text-[#C90019]">It Works</span>
          </h2>

          <p className="mt-1 text-[12px] text-[#333333] sm:text-[13px]">
            A simple and effective way to save lives.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {/* Connecting Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: "easeInOut",
            }}
            style={{ originX: 0 }}
            className="absolute left-[12.5%] right-[12.5%] top-[29px] hidden border-t border-dashed border-[#E9AAB0] lg:block"
          />

          {/* Individual Steps */}
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                variants={stepVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -7 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.12, rotate: 5 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                  }}
                  className="mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#FFF0F1] shadow-sm"
                >
                  <Icon
                    size={27}
                    strokeWidth={2.5}
                    className="text-[#C90019]"
                    fill={step.title.includes("Connect") ? "#C90019" : "none"}
                  />
                </motion.div>

                {/* Step Title */}
                <h3 className="text-[13px] font-extrabold leading-tight text-[#171717] sm:text-[14px]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-[11px] leading-[1.5] text-[#333333] sm:text-[12px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
