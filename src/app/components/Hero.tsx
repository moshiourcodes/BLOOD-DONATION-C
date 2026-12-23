// import Link from "next/link";
// import Image from "next/image";
// import {
//   Heart,
//   UserRoundPlus,
//   Search,
//   Droplet,
//   Users,
//   MapPin,
//   AlertCircle,
// } from "lucide-react";

// const statistics = [
//   {
//     icon: UserRoundPlus,
//     value: "12,430+",
//     label: "Registered Donors",
//   },
//   {
//     icon: Droplet,
//     value: "3,560+",
//     label: "Donation Requests",
//   },
//   {
//     icon: Users,
//     value: "7,920+",
//     label: "Lives Supported",
//   },
// ];

// export default function Hero() {
//   return (
//     <section className="w-full overflow-hidden bg-white">
//       <div className="mx-auto grid min-h-[470px] w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-10 lg:gap-10 lg:px-12 lg:py-8">
//         {/* LEFT CONTENT */}
//         <div className="relative z-10 flex flex-col items-start">
//           {/* Badge */}
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF0F1] px-4 py-2">
//             <Heart size={15} className="fill-[#C90019] text-[#C90019]" />

//             <span className="text-[12px] font-semibold text-[#B90019]">
//               Save Lives, Donate Blood
//             </span>
//           </div>

//           {/* Heading */}
//           <h1 className="text-[40px] font-extrabold leading-[1.1] tracking-[-1.6px] text-[#151C28] sm:text-[46px] lg:text-[48px]">
//             Be Someone’s
//             <span className="block whitespace-nowrap text-[#C90019]">
//               Lifeline Today
//             </span>
//           </h1>

//           {/* Description */}
//           <p className="mt-4 max-w-[440px] text-[14px] leading-[1.6] text-[#292929]">
//             <span className="font-semibold">BloodBondu</span> connects blood
//             donors with people in urgent need of blood, making the donation
//             process faster, easier, and more reliable.
//           </p>

//           {/* CTA BUTTONS */}
//           <div className="mt-6 flex flex-wrap items-center gap-4">
//             <Link
//               href="/register"
//               className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#C90019] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#A90016]"
//             >
//               <UserRoundPlus size={17} />
//               Join as a Donor
//             </Link>

//             <Link
//               href="/search-donors"
//               className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#C90019] bg-white px-6 text-[14px] font-semibold text-[#A90016] transition-colors hover:bg-[#FFF0F1]"
//             >
//               <Search size={17} />
//               Search Donors
//             </Link>
//           </div>

//           {/* STATISTICS */}
//           <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
//             {statistics.map((stat) => {
//               const Icon = stat.icon;

//               return (
//                 <div key={stat.label} className="flex items-center gap-3">
//                   <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F1]">
//                     <Icon
//                       size={23}
//                       strokeWidth={2.3}
//                       className="text-[#C90019]"
//                     />
//                   </div>

//                   <div>
//                     <h3 className="text-[20px] font-extrabold leading-tight text-[#171717]">
//                       {stat.value}
//                     </h3>

//                     <p className="mt-1 whitespace-nowrap text-[12px] text-[#444444]">
//                       {stat.label}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* RIGHT IMAGE SECTION */}
//         <div className="relative mx-auto flex h-[420px] w-full max-w-[520px] items-center justify-center">
//           {/* Pink decorative background */}
//           <div className="absolute left-[4%] top-[8%] h-[78%] w-[90%] rounded-[35%_25%_35%_25%] bg-[#FFF0F2]" />

//           {/* Decorative dashed circles */}
//           <div className="absolute -left-[1%] top-[54%] h-[110px] w-[110px] rounded-full border border-dashed border-[#EFA5AD] opacity-80" />

//           <div className="absolute -right-[1%] top-[40%] h-[95px] w-[120px] rounded-full border border-dashed border-[#EFA5AD] opacity-80" />

//           {/* BLOOD DONATION IMAGE */}
//           <div className="relative z-10 h-[370px] w-full">
//             <Image
//               src="/blood-picture.png"
//               alt="Blood donation illustration showing helping hands and a blood bag"
//               fill
//               priority
//               sizes="(max-width: 768px) 90vw, 520px"
//               className="object-contain object-center"
//             />
//           </div>

//           {/* Floating heart */}
//           <div className="absolute left-[3%] top-[29%] z-20 flex h-[60px] w-[65px] items-center justify-center rounded-[20px] bg-[#E92E43] shadow-lg">
//             <Heart size={29} className="fill-white text-white" />
//           </div>

//           {/* Urgent blood card */}
//           <div className="absolute right-0 top-[5%] z-20 w-[165px] rounded-[14px] bg-white px-4 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.10)]">
//             <div className="flex items-center gap-2">
//               <Droplet size={15} className="fill-[#C90019] text-[#C90019]" />

//               <span className="text-[12px] font-bold text-[#171717]">
//                 A+ Blood Needed
//               </span>
//             </div>

//             <div className="mt-2 flex items-center gap-2">
//               <MapPin size={14} className="text-[#444444]" />

//               <span className="text-[12px] text-[#333333]">Dhaka, Mirpur</span>
//             </div>

//             <div className="mt-2 flex items-center gap-2">
//               <AlertCircle size={14} className="text-[#C90019]" />

//               <span className="text-[12px] font-bold text-[#C90019]">
//                 Urgent
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }














"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  UserRoundPlus,
  Search,
  Droplet,
  Users,
  MapPin,
  AlertCircle,
} from "lucide-react";

const statistics = [
  {
    icon: UserRoundPlus,
    value: "12,430+",
    label: "Registered Donors",
  },
  {
    icon: Droplet,
    value: "3,560+",
    label: "Donation Requests",
  },
  {
    icon: Users,
    value: "7,920+",
    label: "Lives Supported",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[470px] w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-10 lg:gap-10 lg:px-12 lg:py-8">

        {/* LEFT CONTENT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-start"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF0F1] px-4 py-2"
          >
            <Heart
              size={15}
              className="fill-[#C90019] text-[#C90019]"
            />

            <span className="text-[12px] font-semibold text-[#B90019]">
              Save Lives, Donate Blood
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-[40px] font-extrabold leading-[1.1] tracking-[-1.6px] text-[#151C28] sm:text-[46px] lg:text-[48px]"
          >
            Be Someone’s
            <span className="block whitespace-nowrap text-[#C90019]">
              Lifeline Today
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-[440px] text-[14px] leading-[1.6] text-[#292929]"
          >
            <span className="font-semibold">BloodBondu</span> connects blood
            donors with people in urgent need of blood, making the donation
            process faster, easier, and more reliable.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/register"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#C90019] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#A90016]"
              >
                <UserRoundPlus size={17} />
                Join as a Donor
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/search-donors"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#C90019] bg-white px-6 text-[14px] font-semibold text-[#A90016] transition-colors hover:bg-[#FFF0F1]"
              >
                <Search size={17} />
                Search Donors
              </Link>
            </motion.div>
          </motion.div>

          {/* STATISTICS */}
          <motion.div
            variants={containerVariants}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5"
          >
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F1]">
                    <Icon
                      size={23}
                      strokeWidth={2.3}
                      className="text-[#C90019]"
                    />
                  </div>

                  <div>
                    <h3 className="text-[20px] font-extrabold leading-tight text-[#171717]">
                      {stat.value}
                    </h3>

                    <p className="mt-1 whitespace-nowrap text-[12px] text-[#444444]">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 35 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
            delay: 0.2,
          }}
          className="relative mx-auto flex h-[420px] w-full max-w-[520px] items-center justify-center"
        >
          {/* Pink decorative background */}
          <motion.div
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[4%] top-[8%] h-[78%] w-[90%] rounded-[35%_25%_35%_25%] bg-[#FFF0F2]"
          />

          {/* Decorative dashed circles */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-[1%] top-[54%] h-[110px] w-[110px] rounded-full border border-dashed border-[#EFA5AD] opacity-80"
          />

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-[1%] top-[40%] h-[95px] w-[120px] rounded-full border border-dashed border-[#EFA5AD] opacity-80"
          />

          {/* BLOOD DONATION IMAGE */}
          <div className="relative z-10 h-[370px] w-full">
            <Image
              src="/blood-picture.png"
              alt="Blood donation illustration showing helping hands and a blood bag"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 520px"
              className="object-contain object-center"
            />
          </div>

          {/* Floating heart */}
          <motion.div
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[3%] top-[29%] z-20 flex h-[60px] w-[65px] items-center justify-center rounded-[20px] bg-[#E92E43] shadow-lg"
          >
            <Heart
              size={29}
              className="fill-white text-white"
            />
          </motion.div>

          {/* Urgent blood card */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.7,
              ease: "easeOut",
            }}
            whileHover={{ y: -5 }}
            className="absolute right-0 top-[5%] z-20 w-[165px] rounded-[14px] bg-white px-4 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.10)]"
          >
            <div className="flex items-center gap-2">
              <Droplet
                size={15}
                className="fill-[#C90019] text-[#C90019]"
              />

              <span className="text-[12px] font-bold text-[#171717]">
                A+ Blood Needed
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <MapPin size={14} className="text-[#444444]" />

              <span className="text-[12px] text-[#333333]">
                Dhaka, Mirpur
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <AlertCircle size={14} className="text-[#C90019]" />

              <span className="text-[12px] font-bold text-[#C90019]">
                Urgent
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
