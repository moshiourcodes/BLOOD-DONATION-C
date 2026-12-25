/** Bangladesh district/upazila options already used by the public search UI. */
export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export const DISTRICTS = [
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
] as const;

export const UPAZILAS_BY_DISTRICT: Record<string, readonly string[]> = {
  Dhaka: ["Dhamrai", "Dohar", "Keraniganj", "Nawabganj", "Savar"],
  Gazipur: ["Gazipur Sadar", "Kaliakair", "Kaliganj", "Kapasia", "Sreepur"],
  Narayanganj: ["Araihazar", "Sonargaon", "Rupganj", "Bandar", "Narayanganj Sadar"],
  Tangail: ["Tangail Sadar", "Mirzapur", "Madhupur", "Gopalpur"],
  Mymensingh: ["Mymensingh Sadar", "Trishal", "Muktagacha", "Bhaluka"],
  Chattogram: ["Anwara", "Boalkhali", "Hathazari", "Rangunia", "Sitakunda"],
  Sylhet: ["Sylhet Sadar", "Beanibazar", "Golapganj", "Jaintiapur"],
  Rajshahi: ["Rajshahi Sadar", "Paba", "Godagari", "Bagha"],
  Khulna: ["Khulna Sadar", "Dumuria", "Batiaghata", "Dacope"],
  Barishal: ["Barishal Sadar", "Bakerganj", "Banaripara", "Wazirpur"],
  Rangpur: ["Rangpur Sadar", "Gangachara", "Mithapukur", "Pirgachha"],
  Cumilla: ["Cumilla Sadar", "Laksam", "Debidwar", "Daudkandi"],
};
