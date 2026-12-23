
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Droplet, MapPin, Building2, Search } from "lucide-react";

const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

const districts = [
  "Dhaka",
  "Gazipur",
  "Narayanganj",
  "Tangail",
  "Mymensingh",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Rangpur",
  "Cumilla",
];

const upazilasByDistrict: Record<string, string[]> = {
  Dhaka: [
    "Dhamrai",
    "Dohar",
    "Keraniganj",
    "Nawabganj",
    "Savar",
  ],
  Gazipur: [
    "Gazipur Sadar",
    "Kaliakair",
    "Kaliganj",
    "Kapasia",
    "Sreepur",
  ],
  Narayanganj: [
    "Araihazar",
    "Sonargaon",
    "Rupganj",
    "Bandar",
    "Narayanganj Sadar",
  ],
  Tangail: [
    "Tangail Sadar",
    "Mirzapur",
    "Madhupur",
    "Gopalpur",
  ],
  Mymensingh: [
    "Mymensingh Sadar",
    "Trishal",
    "Muktagacha",
    "Bhaluka",
  ],
  Chattogram: [
    "Anwara",
    "Boalkhali",
    "Hathazari",
    "Rangunia",
    "Sitakunda",
  ],
  Sylhet: [
    "Sylhet Sadar",
    "Beanibazar",
    "Golapganj",
    "Jaintiapur",
  ],
  Rajshahi: [
    "Rajshahi Sadar",
    "Paba",
    "Godagari",
    "Bagha",
  ],
  Khulna: [
    "Khulna Sadar",
    "Dumuria",
    "Batiaghata",
    "Dacope",
  ],
  Barishal: [
    "Barishal Sadar",
    "Bakerganj",
    "Banaripara",
    "Wazirpur",
  ],
  Rangpur: [
    "Rangpur Sadar",
    "Gangachara",
    "Mithapukur",
    "Pirgachha",
  ],
  Cumilla: [
    "Cumilla Sadar",
    "Laksam",
    "Debidwar",
    "Daudkandi",
  ],
};

export default function SearchBlood() {
  const router = useRouter();

  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const availableUpazilas = district
    ? upazilasByDistrict[district] || []
    : [];

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);
    if (upazila) params.set("upazila", upazila);

    router.push(`/search-donors?${params.toString()}`);
  };

  return (
    <section className="w-full bg-white px-5 py-5 sm:px-8">
      <div className="mx-auto w-full max-w-[1180px] rounded-[18px] bg-[#FFF1F2] px-5 py-6 sm:px-8 md:py-7">

        {/* Heading */}
        <div className="mb-5 text-center">
          <h2 className="text-[23px] font-extrabold leading-tight tracking-[-0.7px] text-[#151C28] sm:text-[26px]">
            Search <span className="text-[#C90019]">Blood Donors</span>
          </h2>

          <p className="mt-1 text-[12px] text-[#333333] sm:text-[13px]">
            Find nearby blood donors by blood group and location.
          </p>
        </div>

        {/* Search Form */}
        <div className="mx-auto grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.75fr]">

          {/* Blood Group */}
          <div className="relative">
            <Droplet
              size={15}
              className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 fill-[#C90019] text-[#C90019]"
            />

            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              className="h-[46px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#E5E5E5] bg-white pl-10 pr-9 text-[12px] font-medium text-[#333333] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
            >
              <option value="">Select Blood Group</option>

              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-[#333333]">
              ▼
            </span>
          </div>

          {/* District */}
          <div className="relative">
            <MapPin
              size={15}
              className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 fill-[#C90019] text-[#C90019]"
            />

            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setUpazila("");
              }}
              className="h-[46px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#E5E5E5] bg-white pl-10 pr-9 text-[12px] font-medium text-[#333333] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
            >
              <option value="">Select District</option>

              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-[#333333]">
              ▼
            </span>
          </div>

          {/* Upazila */}
          <div className="relative">
            <Building2
              size={15}
              className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[#C90019]"
            />

            <select
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              disabled={!district}
              className="h-[46px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#E5E5E5] bg-white pl-10 pr-9 text-[12px] font-medium text-[#333333] outline-none transition focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
            >
              <option value="">
                {district ? "Select Upazila" : "Select District First"}
              </option>

              {availableUpazilas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-[#333333]">
              ▼
            </span>
          </div>

          {/* Search Button */}
          <button
            type="button"
            onClick={handleSearch}
            className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#C90019] px-5 text-[12px] font-bold text-white transition duration-200 hover:bg-[#A90016] active:scale-[0.98]"
          >
            <Search size={15} />
            Search Donors
          </button>
        </div>
      </div>
    </section>
  );
}
