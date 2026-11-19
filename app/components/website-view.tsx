"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  feesFor,
  formatINR,
  loanSlabs,
  type LoanSlab,
} from "../lib/ndfc-data";
import { useApp } from "./ndfc-context";

const galleryItems = [
  {
    src: "https://placehold.co/600x400/0f2942/d4af37?text=Kolkata+Head+Office",
    alt: "Kolkata Head Office",
    captionEn: "Kolkata Registered Office - Bansdroni",
    captionBn: "কলকাতা রেজিস্টার্ড অফিস - বাঁশদ্রোণী",
  },
  {
    src: "https://placehold.co/600x400/1e3a8a/ffffff?text=Loan+Disbursement+Camp",
    alt: "Loan disbursement camp",
    captionEn: "Youth Business Loan Distribution Camp",
    captionBn: "যুব ব্যবসায়িক লোন বিতরণ ক্যাম্প",
  },
  {
    src: "https://placehold.co/600x400/ca8a04/ffffff?text=Govt+Guarantor+Verification",
    alt: "Government guarantor verification",
    captionEn: "Government Employee Guarantor Verification",
    captionBn: "সরকারি কর্মচারী গ্যারান্টর ভেরিফিকেশন",
  },
];

function Hero() {
  const { t, openLoan, scrollToSection } = useApp();
  const [qualification, setQualification] = useState("8");
  const [amount, setAmount] = useState(200000);
  const fees = feesFor(amount);

  return (
    <section
      id="home-hero"
      className="hero-gradient relative overflow-hidden px-4 py-20 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] opacity-10 [background-size:16px_16px]" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-4 inline-block rounded-full border border-amber-400/30 bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-300">
            <i className="fa-solid fa-shield-halved mr-1" />
            {t(
              "Govt. Compliant Domestic Financing Scheme",
              "সরকারি অনুগত ডোমেস্টিক ফাইন্যান্সিং স্কিম",
            )}
          </span>
          <h2 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t(
              "Empowering Indian Citizens With Easy Business Loans (Age 18-35)",
              "ভারতের সমস্ত নাগরিকদের জন্য সহজ ব্যবসায়িক ঋণ (বয়স ১৮ থেকে ৩৫ বছর)",
            )}
          </h2>
          <p className="mb-8 text-lg text-slate-300">
            {t(
              "Get business financing from ₹50,000 to ₹5,00,000 based on your educational qualification. Complete instant KYC, CIBIL Check, GPS verification & Digital Contract Signing.",
              "আপনার শিক্ষাগত যোগ্যতার ভিত্তিতে ৫০,০০০ টাকা থেকে ৫,০০,০০০ টাকা পর্যন্ত ব্যবসায়িক ঋণ পান। তাৎক্ষণিক KYC, CIBIL চেক ও ডিজিটাল চুক্তি সম্পন্ন করুন।",
            )}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => openLoan()}
              className="gold-gradient flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-slate-900 shadow-lg transition hover:scale-105"
            >
              <i className="fa-solid fa-arrow-right" />
              <span>
                {t("Start Loan Application", "লোন আবেদন শুরু করুন")}
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("loan-slabs")}
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              {t("View Slabs & Commission", "স্লাব ও কমিশন দেখুন")}
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
          <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-amber-300">
            <i className="fa-solid fa-calculator" />
            <span>
              {t(
                "Quick Loan & Commission Calculator",
                "দ্রুত লোন ও কমিশন ক্যালকুলেটর",
              )}
            </span>
          </h3>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="calcQualification"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                {t(
                  "Select Educational Qualification",
                  "শিক্ষাগত যোগ্যতা নির্বাচন করুন",
                )}
              </label>
              <select
                id="calcQualification"
                value={qualification}
                onChange={(event) => setQualification(event.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm text-white outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="8">Class 8 Pass (₹50,000 - ₹1,00,000)</option>
                <option value="10">Class 10 Pass (₹1,00,000 - ₹2,00,000)</option>
                <option value="12">Class 12 Pass (₹2,00,000 - ₹3,00,000)</option>
                <option value="grad">
                  Graduation / Master / Diploma (₹3,00,000 - ₹5,00,000)
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor="calcAmount"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                {t("Desired Loan Amount (₹)", "কাঙ্ক্ষিত লোন পরিমাণ (₹)")}
              </label>
              <input
                id="calcAmount"
                type="number"
                min={0}
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm text-white outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <div className="space-y-2 rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {t("Processing Fee (1%):", "প্রসেসিং ফি (১%):")}
                </span>
                <span className="font-bold text-amber-400">
                  {formatINR(fees.processing)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {t(
                    "NDFC Incentive / Commission (9%):",
                    "এনডিএফসি কমিশন/ইনসেন্টিভ (৯%):",
                  )}
                </span>
                <span className="font-bold text-emerald-400">
                  {formatINR(fees.commission)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2 font-bold">
                <span className="text-white">
                  {t("Total Commission & Fee (10%):", "মোট কমিশন ও ফি (১০%):")}
                </span>
                <span className="text-amber-300">{formatINR(fees.total)}</span>
              </div>
            </div>
            <p className="text-center text-[11px] text-slate-400">
              {t(
                "*Processing fee & 9% NDFC commission paid via NEFT/RTGS/DD/Online gateway before disbursement.",
                "*প্রসেসিং ফি এবং ৯% এনডিএফসি কমিশন লোন ডিসবার্সমেন্টের পূর্বে NEFT/RTGS/DD/অনলাইন গেটওয়ে মাধ্যমে প্রদান করতে হবে।",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SlabCard({ slab }: { slab: LoanSlab }) {
  const { t, openLoan } = useApp();

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition hover:shadow-xl">
      <div>
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${slab.accent}`}
        >
          {slab.badge}
        </div>
        <h3 className="mb-2 text-lg font-bold text-ndfcBlue">
          {slab.label === "Graduation/Master/Diploma"
            ? t(
                "Graduation / Master / Diploma",
                "গ্র্যাজুয়েট / মাস্টার্স / ডিপ্লোমা",
              )
            : slab.label === "Class 8 Pass"
              ? t("Class 8 Pass", "অষ্টম শ্রেণী পাশ")
              : slab.label === "Class 10 Pass"
                ? t("Class 10 Pass", "দশম শ্রেণী পাশ")
                : t("Class 12 Pass", "দ্বাদশ শ্রেণী পাশ")}
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          {t(slab.descriptionEn, slab.descriptionBn)}
        </p>
        <div className="mb-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
          <span className="block text-xs text-slate-500">
            {t("Loan Range", "ঋণের পরিমাণ")}
          </span>
          <span className="text-xl font-extrabold text-blue-600">
            {formatINR(slab.min)} - {formatINR(slab.max)}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => openLoan(slab.label, slab.min, slab.max)}
        className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        {t("Apply Now", "আবেদন করুন")}
      </button>
    </div>
  );
}

function LoanSlabs() {
  const { t } = useApp();

  return (
    <section id="loan-slabs" className="mx-auto max-w-7xl px-4 py-16">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
          {t("Eligibility & Criteria", "যোগ্যতা ও মাপকাঠি")}
        </span>
        <h2 className="mb-4 mt-3 text-3xl font-extrabold text-ndfcBlue">
          {t(
            "Educational Qualification & Loan Slabs (Age 18-35 Years)",
            "শিক্ষাগত যোগ্যতা অনুযায়ী ঋণের স্লাব (বয়স ১৮-৩৫ বছর)",
          )}
        </h2>
        <p className="text-sm text-slate-600">
          {t(
            "Every Indian citizen between 18 and 35 years can apply for domestic business loans tailored to their educational background.",
            "১৮ থেকে ৩৫ বছর বয়সী ভারতের যেকোনো নাগরিক তাদের শিক্ষাগত যোগ্যতা অনুযায়ী ব্যবসায়িক ঋণের জন্য আবেদন করতে পারেন।",
          )}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {loanSlabs.map((slab) => (
          <SlabCard key={slab.label} slab={slab} />
        ))}
      </div>
    </section>
  );
}

function AboutAndManagement() {
  const { t } = useApp();

  return (
    <section id="about-section" className="border-y border-slate-200 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600">
              {t(
                "About National Domestic Finance",
                "জাতীয় ডেস্টিভ ফিনান্স সম্পর্কে",
              )}
            </span>
            <h2 className="mb-6 mt-3 text-3xl font-extrabold text-ndfcBlue">
              {t(
                "Driving Economic Growth & Self-Reliance Across India",
                "ভারত জুড়ে অর্থনৈতিক প্রবৃদ্ধি ও স্বনির্ভরতা গড়ে তোলা",
              )}
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              {t(
                "National Domestic Finance Company Limited (NDFC) is a premier financial institution dedicated to empowering youth between 18 and 35 years. We provide seamless domestic business funding, CIBIL repair assistance, structured education-based loan slabs, and transparent commission disbursements.",
                "ন্যাশনাল ডমেস্টিক ফাইন্যান্স কোম্পানি লিমিটেড (NDFC) একটি শীর্ষস্থানীয় আর্থিক প্রতিষ্ঠান যা ১৮ থেকে ৩৫ বছর বয়সী যুবকদের ক্ষমতায়নে নিবেদিত। আমরা সহজ ব্যবসায়িক ঋণ, সিবিল স্কোর মেরামত সহায়তা এবং স্বচ্ছ কমিশন ব্যবস্থা প্রদান করি।",
              )}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h4 className="mb-1 text-base font-bold text-ndfcBlue">
                  1% Processing Fee
                </h4>
                <p className="text-xs text-slate-500">
                  {t(
                    "Nominal processing fee charged per lakh for loan execution.",
                    "প্রতি লাখে সাশ্রয়ী প্রসেসিং ফি।",
                  )}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h4 className="mb-1 text-base font-bold text-ndfcBlue">
                  9% NDFC Commission
                </h4>
                <p className="text-xs text-slate-500">
                  {t(
                    "Incentive paid to channel partners/executives on sanctioned amount.",
                    "অনুমোদিত পরিমাণের ওপর ইনসেন্টিভ বা কমিশন।",
                  )}
                </p>
              </div>
            </div>
          </div>

          <div
            id="management-section"
            className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl"
          >
            <div className="absolute -bottom-10 -right-10 text-9xl text-amber-400 opacity-10">
              <i className="fa-solid fa-users" />
            </div>
            <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-amber-400">
              <i className="fa-solid fa-user-tie" />
              <span>
                {t(
                  "Company Management Board",
                  "কোম্পানি পরিচালনা পর্ষদ",
                )}
              </span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-slate-900">
                  MD
                </span>
                <span>
                  <span className="block text-base font-bold text-white">
                    Sri. Debabrata Mukherjee
                  </span>
                  <span className="block text-xs text-amber-300">
                    {t(
                      "Managing Director & Chief Executive Officer",
                      "ব্যবস্থাপনা পরিচালক ও প্রধান নির্বাহী কর্মকর্তা",
                    )}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-lg font-bold text-white">
                  FD
                </span>
                <span>
                  <span className="block text-base font-bold text-white">
                    Smt. Ananya Sengupta
                  </span>
                  <span className="block text-xs text-blue-300">
                    {t(
                      "Director of Finance & Credit Operations",
                      "অর্থ ও ক্রেডিট অপারেশন পরিচালক",
                    )}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white">
                  RO
                </span>
                <span>
                  <span className="block text-base font-bold text-white">
                    Kolkata Head Office (Bansdroni)
                  </span>
                  <span className="block text-xs text-emerald-300">
                    {t(
                      "16, Subodh Garden, Bansdroni, Kolkata - 700070",
                      "১৬, সুবোধ গার্ডেন, বাঁশদ্রোণী, কলকাতা-৭০০০৭০",
                    )}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { t } = useApp();

  return (
    <section id="gallery-section" className="mx-auto max-w-7xl px-4 py-16">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
          {t("Visual Showcase", "ভিজ্যুয়াল শোকেস")}
        </span>
        <h2 className="mb-2 mt-3 text-3xl font-extrabold text-ndfcBlue">
          {t(
            "NDFC Corporate Gallery & Success Stories",
            "NDFC কর্পোরেট গ্যালারি এবং সাফল্যের গল্প",
          )}
        </h2>
        <p className="text-sm text-slate-600">
          {t(
            "Glimpses of our branch offices, loan disbursement ceremonies, and successful entrepreneurs.",
            "আমাদের শাখা অফিস, লোন বিতরণ অনুষ্ঠান এবং সফল উদ্যোক্তাদের কিছু মুহূর্ত।",
          )}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item) => (
          <div
            key={item.src}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md"
          >
            <div className="relative h-48 overflow-hidden bg-blue-900">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-4">
                <span className="text-sm font-semibold text-white">
                  {t(item.captionEn, item.captionBn)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CustomerList() {
  const { t, applications } = useApp();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return applications;
    return applications.filter((app) =>
      [app.id, app.name, app.qualification, app.bank, app.status]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [applications, search]);

  return (
    <section
      id="customer-list-section"
      className="border-t border-slate-200 bg-slate-100 py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
              {t("Public Directory", "পাবলিক ডিরেক্টরি")}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-ndfcBlue sm:text-3xl">
              {t(
                "Customer Registration Listed",
                "নিবন্ধিত গ্রাহকদের তালিকা",
              )}
            </h2>
          </div>
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, ID or city..."
              aria-label="Search registered customers"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600 sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <th className="p-4">
                    {t("Reg ID", "রেজি আইডি")}
                  </th>
                  <th className="p-4">
                    {t("Applicant Name", "আবেদনকারীর নাম")}
                  </th>
                  <th className="p-4">{t("Age", "বয়স")}</th>
                  <th className="p-4">{t("Qualification", "যোগ্যতা")}</th>
                  <th className="p-4">
                    {t("Requested Loan", "আবেদিত লোন")}
                  </th>
                  <th className="p-4">{t("Preferred Bank", "পছন্দের ব্যাংক")}</th>
                  <th className="p-4">{t("Status", "স্ট্যাটাস")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap p-4 font-mono text-xs">
                      {app.id}
                    </td>
                    <td className="whitespace-nowrap p-4 font-semibold text-slate-800">
                      {app.name}
                    </td>
                    <td className="p-4">{app.age}</td>
                    <td className="p-4">{app.qualification}</td>
                    <td className="whitespace-nowrap p-4">
                      {formatINR(app.amount)}
                    </td>
                    <td className="p-4">{app.bank}</td>
                    <td className="whitespace-nowrap p-4">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-slate-500">
                      No registrations match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t, scrollToSection, openPortal, openLoan } = useApp();

  const quickLinks = [
    { en: "Home Portal", id: "home-hero" },
    { en: "About Company", id: "about-section" },
    { en: "Loan Slabs & Criteria", id: "loan-slabs" },
    { en: "Corporate Gallery", id: "gallery-section" },
    { en: "Customer Directory", id: "customer-list-section" },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-900 px-4 py-12 text-slate-400">
      <div className="mx-auto mb-8 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="gold-gradient flex h-10 w-10 items-center justify-center rounded-lg text-xl font-bold text-slate-900">
              <i className="fa-solid fa-landmark" />
            </span>
            <span className="text-base font-bold text-white">NDFC Limited</span>
          </div>
          <p className="mb-4 text-xs">
            {t(
              "National Domestic Finance Company Limited is committed to fostering youth entrepreneurship and financial inclusion across India.",
              "ন্যাশনাল ডেস্টিভ ফিনান্স কোম্পানি লিমিটেড ভারত জুড়ে তরুণদের উদ্যোক্তা এবং আর্থিক অন্তর্ভুক্তি বৃদ্ধিতে প্রতিশ্রুতিবদ্ধ।",
            )}
          </p>
          <p className="text-xs font-semibold text-amber-400">
            Website: ndfc.com | Email: info@ndfc.com
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {t("Quick Links", "দ্রুত লিঙ্ক")}
          </h4>
          <ul className="space-y-2 text-xs">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="transition hover:text-amber-400"
                >
                  {link.en}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {t("Portals & Login", "পোর্টাল ও লগইন")}
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                type="button"
                onClick={() => openPortal("customer")}
                className="transition hover:text-amber-400"
              >
                Customer Working Dashboard
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openPortal("bank")}
                className="transition hover:text-amber-400"
              >
                Bank Sanction &amp; Payment Portal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openPortal("employee")}
                className="transition hover:text-amber-400"
              >
                NDFC Employee Office Dashboard
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openLoan()}
                className="transition hover:text-amber-400"
              >
                New Loan Application
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">
            {t("Registered Office (RO)", "নিবন্ধিত অফিস")}
          </h4>
          <p className="mb-2 text-xs">16, Subodh Garden, Bansdroni, Kolkata-700070</p>
          <p className="mb-2 text-xs">
            <i className="fa-solid fa-phone mr-1 text-amber-400" /> +91 9831031447
          </p>
          <p className="text-xs">
            <i className="fa-solid fa-envelope mr-1 text-amber-400" /> info@ndfc.com
          </p>
          <div className="mt-4 flex gap-3 text-lg">
            <a href="#" aria-label="Facebook" className="hover:text-amber-400">
              <i className="fa-brands fa-facebook" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-amber-400">
              <i className="fa-brands fa-twitter" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-amber-400">
              <i className="fa-brands fa-linkedin" />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-amber-400">
              <i className="fa-brands fa-youtube" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
        <p>
          &copy; 2026 National Domestic Finance Company Limited (NDFC). All
          Rights Reserved. | Designed for All Indian Citizens.
        </p>
      </div>
    </footer>
  );
}

export default function WebsiteView() {
  return (
    <div id="website-view" className="flex flex-1 flex-col">
      <Hero />
      <LoanSlabs />
      <AboutAndManagement />
      <Gallery />
      <CustomerList />
      <Footer />
    </div>
  );
}
