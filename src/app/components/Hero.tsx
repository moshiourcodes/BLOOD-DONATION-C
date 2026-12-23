
import Link from "next/link";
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

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[440px] w-full max-w-[1180px] items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-10 lg:gap-12 lg:px-12 lg:py-12">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col items-start">

          {/* Small badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF0F1] px-3.5 py-1.5">
            <Heart
              size={13}
              className="fill-[#C90019] text-[#C90019]"
            />
            <span className="text-[11px] font-semibold text-[#B90019]">
              Save Lives, Donate Blood
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-[520px] text-[38px] font-extrabold leading-[1.12] tracking-[-1.8px] text-[#151C28] sm:text-[44px] lg:text-[48px]">
            Be Someone’s
            <span className="block text-[#C90019]">
              Lifeline Today
            </span>
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-[440px] text-[13px] leading-[1.55] text-[#292929] sm:text-[14px]">
            <span className="font-semibold">BloodBondu</span> connects blood
            donors with people in urgent need of blood, making the donation
            process faster, easier, and more reliable.
          </p>

          {/* CTA buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[10px] bg-[#C90019] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#A90016]"
            >
              <UserRoundPlus size={14} />
              Join as a Donor
            </Link>

            <Link
              href="/search-donors"
              className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[10px] border border-[#C90019] bg-white px-5 text-[12px] font-semibold text-[#A90016] transition-colors hover:bg-[#FFF0F1]"
            >
              <Search size={14} />
              Search Donors
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-7 flex w-full flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-7">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-2"
                >
                  <div className="flex h-[37px] w-[37px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F1]">
                    <Icon
                      size={19}
                      strokeWidth={2.5}
                      className="text-[#C90019]"
                    />
                  </div>

                  <div>
                    <h3 className="text-[16px] font-extrabold leading-tight text-[#171717]">
                      {stat.value}
                    </h3>
                    <p className="mt-1 whitespace-nowrap text-[10px] text-[#444444]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center">

          {/* Pink decorative background */}
          <div className="absolute left-[4%] top-[8%] h-[78%] w-[90%] rounded-[35%_25%_35%_25%] bg-[#FFF0F2]" />

          {/* Decorative dashed circles */}
          <div className="absolute -left-[1%] top-[54%] h-[100px] w-[95px] rounded-full border border-dashed border-[#EFA5AD] opacity-80" />

          <div className="absolute -right-[1%] top-[40%] h-[85px] w-[110px] rounded-full border border-dashed border-[#EFA5AD] opacity-80" />

          {/* Drop-shaped image */}
          <div
            className="relative z-10 h-[335px] w-[285px] bg-[#C90019] p-[4px] sm:h-[355px] sm:w-[305px]"
            style={{
              clipPath:
                "polygon(50% 0%, 96% 34%, 95% 59%, 85% 79%, 68% 94%, 50% 100%, 32% 94%, 15% 79%, 5% 59%, 4% 34%)",
            }}
          >
            <div
              className="h-full w-full overflow-hidden bg-[#F8E6E8]"
              style={{
                clipPath:
                  "polygon(50% 0%, 96% 34%, 95% 59%, 85% 79%, 68% 94%, 50% 100%, 32% 94%, 15% 79%, 5% 59%, 4% 34%)",
              }}
            >
              <img
                src="/images/blood-donation-hero.jpg"
                alt="A blood donor holding a red stress ball during blood donation"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Floating heart icon */}
          <div className="absolute left-[8%] top-[30%] z-20 flex h-[57px] w-[65px] items-center justify-center rounded-[20px] bg-[#E92E43] shadow-lg">
            <Heart
              size={27}
              className="fill-white text-white"
            />
          </div>

          {/* Urgent blood card */}
          <div className="absolute right-[-1%] top-[7%] z-20 w-[150px] rounded-[14px] bg-white px-3 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.10)] sm:right-[-3%]">
            <div className="flex items-center gap-2">
              <Droplet
                size={13}
                className="fill-[#C90019] text-[#C90019]"
              />
              <span className="text-[10px] font-bold text-[#171717]">
                A+ Blood Needed
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <MapPin size={12} className="text-[#444444]" />
              <span className="text-[10px] text-[#333333]">
                Dhaka, Mirpur
              </span>
            </div>

            <div className="mt-1 flex items-center gap-2">
              <AlertCircle
                size={12}
                className="fill-[#C90019] text-white"
              />
              <span className="text-[10px] font-bold text-[#C90019]">
                Urgent
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
