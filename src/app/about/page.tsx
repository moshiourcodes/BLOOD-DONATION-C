"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Droplet,
  Heart,
  Users,
  ShieldCheck,
  Search,
  UserRoundPlus,
  ArrowRight,
  ArrowLeft,
  Code2,
  Database,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Find Blood Donors",
    description:
      "Search for available blood donors by blood group and location when someone needs blood.",
  },
  {
    icon: Heart,
    title: "Blood Donation Requests",
    description:
      "Create and manage blood donation requests to connect with people who can help.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Bring donors, volunteers, and administrators together to support people in need.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Separate permissions for donors, volunteers, and administrators help keep the platform organized.",
  },
];

const technologies = [
  { name: "Next.js", icon: Globe },
  { name: "TypeScript", icon: Code2 },
  { name: "Tailwind CSS", icon: Code2 },
  { name: "Node.js", icon: Code2 },
  { name: "Express.js", icon: Code2 },
  { name: "MongoDB", icon: Database },
];

const roles = [
  {
    title: "Donor",
    description:
      "Create a profile, find donation requests, and help people by donating blood.",
    icon: Heart,
  },
  {
    title: "Volunteer",
    description:
      "Support the donation process by updating donation request statuses.",
    icon: Users,
  },
  {
    title: "Admin",
    description:
      "Manage users and oversee donation requests across the platform.",
    icon: ShieldCheck,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative bg-[#FFF5F6] px-5 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-[1180px]">
          {/* BACK TO HOME BUTTON */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E9AAB0] bg-white px-4 text-sm font-semibold text-[#B90019] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:bg-[#C90019] hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </motion.div>

          {/* HERO CONTENT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto max-w-[760px] py-10 text-center sm:py-12"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C90019] shadow-lg shadow-red-200">
              <Droplet size={34} className="fill-white text-white" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#B90019]">
              About Our Project
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#151C28] sm:text-5xl">
              Every Drop Can
              <span className="block text-[#C90019]">Make a Difference.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[650px] text-sm leading-7 text-gray-600 sm:text-base">
              BloodBondu is a blood donation platform designed to connect blood
              donors with people who urgently need blood. Our goal is to make
              finding donors and coordinating blood donations easier and more
              accessible.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/search-donors"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#C90019] px-6 text-sm font-bold text-white transition hover:bg-[#A90016]"
              >
                <Search size={17} />
                Search Donors
              </Link>

              <Link
                href="/sign-up"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#C90019] bg-white px-6 text-sm font-bold text-[#C90019] transition hover:bg-[#FFF0F1]"
              >
                Join as a Donor
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#C90019]">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#151C28]">
              Connecting Donors.
              <span className="block text-[#C90019]">Supporting Lives.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              BloodBondu is developed to make blood donation coordination more
              convenient through a digital platform. People can discover
              donation opportunities, create blood requests, and connect with a
              community of donors.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              The platform also provides dedicated roles for donors, volunteers,
              and administrators so that donation requests can be managed in an
              organized way.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[28px] bg-[#FFF0F1] p-8 sm:p-10"
          >
            <div className="absolute -right-3 -top-3 h-20 w-20 rounded-full border-2 border-dashed border-[#E9AAB0]" />

            <div className="relative space-y-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C90019] text-white">
                <Heart size={29} />
              </div>

              <h3 className="text-2xl font-extrabold text-[#151C28]">
                Our Mission
              </h3>

              <p className="text-sm leading-7 text-gray-700">
                To build a helpful and accessible community where people can
                connect through blood donation and support those who need it
                most.
              </p>

              <div className="border-t border-[#E9C7CA] pt-5">
                <p className="text-sm font-bold text-[#B90019]">
                  Donate Blood. Support Life.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section className="bg-[#FAFAFA] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[1100px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl font-extrabold text-[#151C28]">
              What Makes <span className="text-[#C90019]">BloodBondu?</span>
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Features designed to make blood donation coordination easier.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        delay: index * 0.12,
                      },
                    },
                  }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0F1]">
                    <Icon size={24} className="text-[#C90019]" />
                  </div>

                  <h3 className="text-base font-extrabold text-[#151C28]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USER ROLES */}
      <section className="px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-[#151C28]">
              Who Can Use <span className="text-[#C90019]">BloodBondu?</span>
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Three roles work together to support blood donation.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {roles.map((role, index) => {
              const Icon = role.icon;

              return (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="rounded-2xl border border-gray-200 p-7 text-center transition hover:border-[#E9AAB0] hover:shadow-md"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0F1]">
                    <Icon size={26} className="text-[#C90019]" />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[#151C28]">
                    {role.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {role.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="bg-[#FFF5F6] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[1000px] text-center">
          <h2 className="text-3xl font-extrabold text-[#151C28]">
            Built With <span className="text-[#C90019]">Modern Technology</span>
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Technologies used to develop the BloodBondu platform.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {technologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <div
                  key={technology.name}
                  className="flex items-center gap-2 rounded-xl border border-[#F0DADD] bg-white px-5 py-3 shadow-sm"
                >
                  <Icon size={18} className="text-[#C90019]" />
                  <span className="text-sm font-semibold text-[#252525]">
                    {technology.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-5 py-14 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[1100px] rounded-2xl bg-[#C90019] px-6 py-12 text-center sm:px-10"
        >
          <Heart size={35} className="mx-auto mb-4 fill-white text-white" />

          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Be Someone&apos;s Lifeline Today
          </h2>

          <p className="mx-auto mt-3 max-w-[550px] text-sm leading-6 text-white/90">
            Join BloodBondu and become part of a community that believes every
            drop of blood can make a difference.
          </p>

          <Link
            href="/sign-up"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#C90019] transition hover:bg-[#FFF0F1]"
          >
            <UserRoundPlus size={18} />
            Join as a Donor
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
