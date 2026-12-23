"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, ShieldCheck, Leaf } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Save Lives",
    description: "Help patients in emergencies, surgeries, and critical care.",
    iconClass: "fill-[#C90019] text-[#C90019]",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Healthy",
    description:
      "A safe process that also helps keep your own health in check.",
    iconClass: "text-[#A94313]",
  },
  {
    icon: Leaf,
    title: "Make an Impact",
    description:
      "Be part of a caring community that stands beside people in need.",
    iconClass: "fill-[#A94313] text-[#A94313]",
  },
];

export default function WhyDonateBlood() {
  const shouldReduceMotion = useReducedMotion();

  const imageVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      x: shouldReduceMotion ? 0 : -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const contentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-10 sm:px-8 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-12">
        {/* LEFT IMAGE */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          {/* Red decorative background */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute -left-2 -top-3 h-[95%] w-[95%] rounded-[55px_45px_55px_45px] bg-[#C90019]"
          />

          {/* Blood donation image */}
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 h-[230px] w-full overflow-hidden rounded-[38px] border-[3px] border-white shadow-sm sm:h-[260px]"
          >
            <Image
              src="/blood-donation-picture.png"
              alt="Hands holding a red blood drop with a white heart"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 460px"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-[26px] font-extrabold leading-tight tracking-[-0.7px] text-[#151C28] sm:text-[28px]"
          >
            Why <span className="text-[#C90019]">Donate Blood?</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-2 max-w-[440px] text-[13px] leading-[1.6] text-[#333333] sm:text-[14px]"
          >
            Blood donation is a safe, simple, and powerful way to help others.
            Your donation can save up to three lives.
          </motion.p>

          {/* Benefits */}
          <div className="mt-5 flex flex-col gap-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? undefined : { x: 6 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { scale: 1.12, rotate: 5 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                    }}
                    className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F1]"
                  >
                    <Icon
                      size={19}
                      strokeWidth={2.2}
                      className={benefit.iconClass}
                    />
                  </motion.div>

                  {/* Text */}
                  <div>
                    <h3 className="text-[14px] font-extrabold leading-tight text-[#171717]">
                      {benefit.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-[1.5] text-[#333333] sm:text-[12px]">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
