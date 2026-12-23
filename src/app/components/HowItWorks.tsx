
import {
  UserRoundPlus,
  Search,
  Heart,
  Users,
} from "lucide-react";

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
  return (
    <section className="w-full bg-white px-5 py-8 sm:px-8 md:py-10">
      <div className="mx-auto w-full max-w-[1120px]">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-[25px] font-extrabold leading-tight tracking-[-0.7px] text-[#151C28] sm:text-[27px]">
            How <span className="text-[#C90019]">It Works</span>
          </h2>

          <p className="mt-1 text-[12px] text-[#333333] sm:text-[13px]">
            A simple and effective way to save lives.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">

          {/* Connecting Line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden border-t border-dashed border-[#E9AAB0] lg:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <div className="mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#FFF0F1]">
                  <Icon
                    size={27}
                    strokeWidth={2.8}
                    className="text-[#C90019]"
                    fill={
                      step.title.includes("Connect")
                        ? "#C90019"
                        : "none"
                    }
                  />
                </div>

                {/* Step Title */}
                <h3 className="text-[13px] font-extrabold leading-tight text-[#171717] sm:text-[14px]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-[11px] leading-[1.5] text-[#333333] sm:text-[12px]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
