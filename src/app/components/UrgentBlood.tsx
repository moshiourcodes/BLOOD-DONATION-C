
import Link from "next/link";
import { Droplet } from "lucide-react";

export default function UrgentBlood() {
  return (
    <section className="w-full bg-white px-5 py-5 sm:px-8">
      <div className="mx-auto flex min-h-[115px] w-full max-w-[1180px] flex-col items-center justify-center rounded-[15px] bg-[#FFF0F1] px-5 py-4 text-center">

        {/* Heading */}
        <h2 className="text-[23px] font-extrabold leading-tight tracking-[-0.6px] text-[#151C28] sm:text-[25px]">
          Need <span className="text-[#C90019]">Blood Urgently?</span>
        </h2>

        {/* Description */}
        <p className="mt-1 text-[12px] leading-[1.5] text-[#333333] sm:text-[13px]">
          Create a blood donation request and get support from nearby donors.
        </p>

        {/* Create Request Button */}
        <Link
          href="/donation-requests/create"
          className="mt-3 inline-flex h-[36px] items-center justify-center gap-2 rounded-[9px] bg-[#C90019] px-5 text-[12px] font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#A90016] active:scale-[0.98]"
        >
          <Droplet
            size={14}
            className="fill-white text-white"
          />
          Create Donation Request
        </Link>
      </div>
    </section>
  );
}
