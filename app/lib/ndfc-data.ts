export type Lang = "en" | "bn";
export type View = "website" | "customer" | "bank" | "employee";
export type ModalName =
  | null
  | "portal"
  | "loan"
  | "payment"
  | "contract"
  | "kyc";
export type PortalType = "customer" | "bank" | "employee";
export type ApplicationStatus =
  | "Pending Approval"
  | "Verified"
  | "Sanctioned"
  | "Disbursed";
export type PaymentStatus = "Pending" | "Paid";

export interface LoanApplication {
  id: string;
  name: string;
  age: number;
  qualification: string;
  amount: number;
  bank: string;
  guarantor: string;
  nominee: string;
  status: ApplicationStatus;
  payment: PaymentStatus;
  cibil: number;
  gps: string;
}

export interface LoanSlab {
  badge: string;
  label: string;
  min: number;
  max: number;
  descriptionEn: string;
  descriptionBn: string;
  accent: string;
}

export const loanSlabs: LoanSlab[] = [
  {
    badge: "A",
    label: "Class 8 Pass",
    min: 50000,
    max: 100000,
    descriptionEn:
      "Minimum age 18, Maximum 35 years with valid ID & School Certificate.",
    descriptionBn:
      "ন্যূনতম বয়স ১৮, সর্বোচ্চ ৩৫ বছর বৈধ আইডি ও সার্টিফিকেট সহ।",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    badge: "B",
    label: "Class 10 Pass",
    min: 100000,
    max: 200000,
    descriptionEn: "Madhyamik or equivalent board pass certificate required.",
    descriptionBn: "মাধ্যমিক বা সমমানের বোর্ড পাশ সার্টিফিকেট প্রয়োজন।",
    accent: "bg-amber-50 text-amber-600",
  },
  {
    badge: "C",
    label: "Class 12 Pass",
    min: 200000,
    max: 300000,
    descriptionEn: "Higher Secondary or vocational equivalent pass.",
    descriptionBn: "উচ্চ মাধ্যমিক বা সমমানের পাশ।",
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    badge: "D",
    label: "Graduation/Master/Diploma",
    min: 300000,
    max: 500000,
    descriptionEn:
      "Higher technical, graduation or postgraduate degree certificate.",
    descriptionBn: "উচ্চতর ডিগ্রি বা ডিপ্লোমা সার্টিফিকেট।",
    accent: "bg-purple-50 text-purple-600",
  },
];

export const bankOptions = [
  "State Bank of India (SBI)",
  "HDFC Bank",
  "ICICI Bank",
  "Punjab National Bank (PNB)",
  "Bandhan Bank",
];

export const seedApplications: LoanApplication[] = [
  {
    id: "NDFC-CUST-9831",
    name: "Rahul Roy",
    age: 24,
    qualification: "Class 10 Pass",
    amount: 150000,
    bank: "State Bank of India (SBI)",
    guarantor: "Subimal Roy (WBSEDCL)",
    nominee: "Sulata Roy (Mother)",
    status: "Pending Approval",
    payment: "Pending",
    cibil: 740,
    gps: "Lat: 22.4832, Lng: 88.3712 (Locked)",
  },
  {
    id: "NDFC-CUST-9832",
    name: "Priya Sharma",
    age: 27,
    qualification: "Class 12 Pass",
    amount: 250000,
    bank: "HDFC Bank",
    guarantor: "Ajoy Kumar (Railways)",
    nominee: "Mita Sharma (Sister)",
    status: "Verified",
    payment: "Paid",
    cibil: 768,
    gps: "Lat: 22.5612, Lng: 88.4021 (Locked)",
  },
  {
    id: "NDFC-CUST-9833",
    name: "Arbab Ali",
    age: 22,
    qualification: "Class 8 Pass",
    amount: 80000,
    bank: "Punjab National Bank (PNB)",
    guarantor: "Nirmal Das (Post Office)",
    nominee: "Jhumu Ali (Spouse)",
    status: "Sanctioned",
    payment: "Paid",
    cibil: 655,
    gps: "Lat: 22.4120, Lng: 88.3456 (Locked)",
  },
  {
    id: "NDFC-CUST-9834",
    name: "Sneha Gupta",
    age: 31,
    qualification: "Graduation/Master/Diploma",
    amount: 420000,
    bank: "ICICI Bank",
    guarantor: "Ranjan Gupta (School Teacher)",
    nominee: "Anil Gupta (Father)",
    status: "Pending Approval",
    payment: "Pending",
    cibil: 702,
    gps: "Lat: 22.5891, Lng: 88.3912 (Locked)",
  },
  {
    id: "NDFC-CUST-9835",
    name: "Md. Irfan",
    age: 29,
    qualification: "Class 10 Pass",
    amount: 175000,
    bank: "Bandhan Bank",
    guarantor: "Bhola Nath (WBSEDCL)",
    nominee: "Rina Begum (Mother)",
    status: "Disbursed",
    payment: "Paid",
    cibil: 721,
    gps: "Lat: 22.4701, Lng: 88.3308 (Locked)",
  },
];

export function formatINR(value: number): string {
  return `₹${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? Math.round(value) : 0)}`;
}

export function feesFor(amount: number) {
  const processing = Math.round(amount * 0.01);
  const commission = Math.round(amount * 0.09);
  return { processing, commission, total: processing + commission };
}

export function slabFor(qualification: string): LoanSlab {
  return (
    loanSlabs.find((slab) => slab.label === qualification) ?? loanSlabs[1]
  );
}

export function downloadTextFile(
  filename: string,
  contents: string,
  type = "text/plain;charset=utf-8",
) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
