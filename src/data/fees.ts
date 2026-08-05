export interface RegistrationFee {
  id: number;
  category: string;
  earlyBird: string;
  regular: string;
  currency: "INR" | "USD";
}

export const feesData: RegistrationFee[] = [
  {
    id: 1,
    category: "Academician",
    earlyBird: "INR 8,000",
    regular: "INR 10,000",
    currency: "INR",
  },
  {
    id: 2,
    category: "Industry Professional",
    earlyBird: "INR 16,000",
    regular: "INR 20,000",
    currency: "INR",
  },
  {
    id: 3,
    category: "Student",
    earlyBird: "INR 5,000",
    regular: "INR 6,000",
    currency: "INR",
  },
  {
    id: 4,
    category: "International Delegate",
    earlyBird: "USD 120",
    regular: "USD 150",
    currency: "USD",
  },
];
