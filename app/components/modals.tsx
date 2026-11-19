"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  bankOptions,
  feesFor,
  formatINR,
  type LoanApplication,
} from "../lib/ndfc-data";
import { useApp } from "./ndfc-context";

function ModalShell({
  children,
  labelledBy,
  wide = false,
}: {
  children: ReactNode;
  labelledBy: string;
  wide?: boolean;
}) {
  const { closeModal } = useApp();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative my-8 max-h-[90vh] w-full overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl ${wide ? "max-w-2xl" : "max-w-md"}`}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close dialog"
          className="absolute right-6 top-6 text-lg text-slate-400 transition hover:text-slate-700"
        >
          <i className="fa-solid fa-xmark" />
        </button>
        {children}
      </div>
    </div>
  );
}

const portalCopy = {
  customer: {
    title: "Customer Login Portal",
    description:
      "Enter your registered mobile or credentials to access your working dashboard.",
    icon: "fa-solid fa-user-lock",
    iconClass: "bg-blue-100 text-blue-600",
  },
  bank: {
    title: "Bank Login Portal",
    description:
      "Sign in to review sanctions, commission settlements and payment verification.",
    icon: "fa-solid fa-building-columns",
    iconClass: "bg-amber-100 text-amber-600",
  },
  employee: {
    title: "Employee Login Portal",
    description:
      "Sign in to verify applications, guarantor KYC and incentive payouts.",
    icon: "fa-solid fa-id-badge",
    iconClass: "bg-purple-100 text-purple-600",
  },
} as const;

function PortalModal() {
  const { portalType, switchView, closeModal, notify } = useApp();
  const [loginId, setLoginId] = useState("9831031447");
  const [password, setPassword] = useState("123456");
  const copy = portalCopy[portalType];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    closeModal();
    switchView(portalType);
    notify(`Signed in to the ${portalType} working dashboard (demo).`);
  };

  return (
    <ModalShell labelledBy="portal-modal-title">
      <div className="mb-6 text-center">
        <div
          className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${copy.iconClass}`}
        >
          <i className={copy.icon} />
        </div>
        <h3 id="portal-modal-title" className="text-2xl font-bold text-ndfcBlue">
          {copy.title}
        </h3>
        <p className="mt-1 text-xs text-slate-500">{copy.description}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="loginIdInput"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Mobile Number or Login ID
          </label>
          <input
            id="loginIdInput"
            type="text"
            required
            value={loginId}
            onChange={(event) => setLoginId(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label
            htmlFor="loginPasswordInput"
            className="mb-1 block text-xs font-medium text-slate-700"
          >
            Access PIN / Password
          </label>
          <input
            id="loginPasswordInput"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-blue-700"
        >
          Login to Working Dashboard
        </button>
      </form>
    </ModalShell>
  );
}

function LoanModal() {
  const { loanSlab, addApplication, switchView, notify } = useApp();
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState(24);
  const [mobile, setMobile] = useState("9831031447");
  const [email, setEmail] = useState("applicant@ndfc.com");
  const [qualification, setQualification] = useState(loanSlab.label);
  const [amount, setAmount] = useState(loanSlab.min);
  const [guarantor, setGuarantor] = useState("Subimal Roy (WBSEDCL Employee)");
  const [nominee, setNominee] = useState("Sulata Roy (Mother)");
  const [bank, setBank] = useState(bankOptions[0]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const application: LoanApplication = {
      id: `NDFC-CUST-${Math.floor(1000 + Math.random() * 9000)}`,
      name: fullName.trim(),
      age,
      qualification,
      amount,
      bank,
      guarantor,
      nominee,
      status: "Pending Approval",
      payment: "Pending",
      cibil: 720,
      gps: "Lat: 22.4832, Lng: 88.3712 (Locked)",
    };
    addApplication(application);
    switchView("customer");
    notify(
      `Application ${application.id} submitted. Complete KYC and fee payment to continue.`,
    );
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600";
  const labelClass = "mb-1 block text-xs font-medium text-slate-700";

  return (
    <ModalShell labelledBy="loan-modal-title" wide>
      <div className="mb-6">
        <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold uppercase text-amber-800">
          Age 18 - 35 Eligibility Check
        </span>
        <h3 id="loan-modal-title" className="mt-2 text-2xl font-bold text-ndfcBlue">
          National Domestic Finance Loan Application
        </h3>
        <p className="text-xs text-slate-500">
          Fill in your educational qualification, personal info, guarantor,
          nominee &amp; preferred bank details.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="appFullName" className={labelClass}>
              Full Name (As per Aadhar)
            </label>
            <input
              id="appFullName"
              required
              placeholder="e.g. Rahul Roy"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="appAge" className={labelClass}>
              Age (Must be 18 to 35 Years)
            </label>
            <input
              id="appAge"
              type="number"
              required
              min={18}
              max={35}
              value={age}
              onChange={(event) => setAge(Number(event.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="appMobile" className={labelClass}>
              Mobile Number
            </label>
            <input
              id="appMobile"
              type="tel"
              required
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="appEmail" className={labelClass}>
              Email ID (For PDF &amp; Sanction)
            </label>
            <input
              id="appEmail"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="appQualification" className={labelClass}>
              Educational Qualification
            </label>
            <select
              id="appQualification"
              value={qualification}
              onChange={(event) => setQualification(event.target.value)}
              className={inputClass}
            >
              <option value="Class 8 Pass">Class 8 Pass (₹50K - ₹1L)</option>
              <option value="Class 10 Pass">Class 10 Pass (₹1L - ₹2L)</option>
              <option value="Class 12 Pass">Class 12 Pass (₹2L - ₹3L)</option>
              <option value="Graduation/Master/Diploma">
                Graduation/Master/Diploma (₹3L - ₹5L)
              </option>
            </select>
          </div>
          <div>
            <label htmlFor="appLoanAmount" className={labelClass}>
              Requested Loan Amount (₹)
            </label>
            <input
              id="appLoanAmount"
              type="number"
              required
              min={1}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="appGuarantor" className={labelClass}>
              Government Employee Guarantor Name &amp; Dept
            </label>
            <input
              id="appGuarantor"
              required
              value={guarantor}
              onChange={(event) => setGuarantor(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="appNominee" className={labelClass}>
              Nominee Name &amp; Relation
            </label>
            <input
              id="appNominee"
              required
              value={nominee}
              onChange={(event) => setNominee(event.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="appPreferredBank" className={labelClass}>
            Preferred Bank for Loan Disbursement
          </label>
          <select
            id="appPreferredBank"
            value={bank}
            onChange={(event) => setBank(event.target.value)}
            className={inputClass}
          >
            {bankOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <p className="font-bold">
            <i className="fa-solid fa-circle-info mr-1" /> Mandatory Compliance
            &amp; Fees:
          </p>
          <p>
            • 1% Processing Fee + 9% NDFC Incentive/Commission (Total 10%) paid
            via NEFT/RTGS/DD/Online Gateway.
          </p>
          <p>
            • GPS Location tracking &amp; Government Employee Guarantor KYC
            validation required upon submission.
          </p>
        </div>

        <button
          type="submit"
          className="gold-gradient w-full rounded-xl py-3.5 text-sm font-bold text-slate-900 shadow-lg transition hover:opacity-95"
        >
          Submit Application &amp; Proceed to Dashboard
        </button>
      </form>
    </ModalShell>
  );
}

function PaymentModal() {
  const { current, completePayment } = useApp();
  const fees = feesFor(current.amount);

  return (
    <ModalShell labelledBy="payment-modal-title">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl text-emerald-600">
          <i className="fa-solid fa-indian-rupee-sign" />
        </div>
        <h3 id="payment-modal-title" className="text-2xl font-bold text-ndfcBlue">
          10% Fee &amp; Commission Settlement
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Pay 1% Processing Fee + 9% NDFC Incentive via NEFT / RTGS / DD /
          Online Gateway.
        </p>
      </div>
      <div className="mb-6 space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">Loan Sanction Amount:</span>
          <span className="font-bold text-slate-800">
            {formatINR(current.amount)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Processing Fee (1%):</span>
          <span className="font-bold text-amber-600">
            {formatINR(fees.processing)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">NDFC Commission (9%):</span>
          <span className="font-bold text-emerald-600">
            {formatINR(fees.commission)}
          </span>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold">
          <span className="text-ndfcBlue">Total Payable (10%):</span>
          <span className="text-blue-600">{formatINR(fees.total)}</span>
        </div>
      </div>
      <div className="space-y-3">
        <span className="block text-xs font-medium text-slate-700">
          Select Payment Mode
        </span>
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => completePayment("Online Gateway")}
            className="rounded-xl border border-blue-600 bg-blue-50 p-3 text-blue-700 transition hover:bg-blue-100"
          >
            Online Gateway
          </button>
          <button
            type="button"
            onClick={() => completePayment("NEFT / RTGS")}
            className="rounded-xl border border-slate-300 p-3 transition hover:bg-slate-50"
          >
            NEFT / RTGS
          </button>
          <button
            type="button"
            onClick={() => completePayment("Demand Draft")}
            className="rounded-xl border border-slate-300 p-3 transition hover:bg-slate-50"
          >
            Demand Draft
          </button>
          <button
            type="button"
            onClick={() => completePayment("Bank Transfer")}
            className="rounded-xl border border-slate-300 p-3 transition hover:bg-slate-50"
          >
            Bank Transfer
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

function ContractModal() {
  const { current, updateApplication, closeModal, notify } = useApp();
  const [signature, setSignature] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateApplication(current.id, {
      status: current.payment === "Paid" ? "Sanctioned" : "Verified",
    });
    closeModal();
    notify(`Digital contract signed by ${signature.trim()} (demo).`);
  };

  return (
    <ModalShell labelledBy="contract-modal-title">
      <div className="mb-4 text-center">
        <h3 id="contract-modal-title" className="text-xl font-bold text-ndfcBlue">
          NDFC Digital Contract Agreement
        </h3>
        <p className="text-xs text-slate-500">
          Official Loan Agreement &amp; 10% Commission Terms
        </p>
      </div>
      <div className="mb-4 max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
        <p className="mb-2 font-bold text-slate-800">
          Agreement No: {current.id} / {new Date().getFullYear()}
        </p>
        <p className="mb-2">
          This agreement is between National Domestic Finance Company Limited
          (NDFC) and the applicant for a domestic business loan of{" "}
          {formatINR(current.amount)}. The applicant confirms that all KYC,
          guarantor and nominee details are accurate.
        </p>
        <p className="mb-2">
          The applicant agrees to pay a 1% processing fee and a 9% NDFC
          incentive/commission (10% total) through NEFT, RTGS, DD or the online
          gateway before disbursement.
        </p>
        <p>
          This is a demonstration agreement generated by the NDFC portal
          prototype and is not a legally binding document.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="signatureInput" className="mb-1 block text-xs font-medium text-slate-700">
            Electronic Signature (Full Name)
          </label>
          <input
            id="signatureInput"
            required
            value={signature}
            onChange={(event) => setSignature(event.target.value)}
            placeholder={current.name}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            required
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-0.5"
          />
          I have read and accept the terms of this demo loan agreement.
        </label>
        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          <i className="fa-solid fa-signature mr-1" /> Sign &amp; Submit Agreement
        </button>
      </form>
    </ModalShell>
  );
}

function KycModal() {
  const { current, updateApplication, closeModal, notify } = useApp();
  const [aadhaar, setAadhaar] = useState("");
  const [pan, setPan] = useState("");
  const [guarantor, setGuarantor] = useState(current.guarantor);
  const [gpsConfirmed, setGpsConfirmed] = useState(true);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateApplication(current.id, { guarantor });
    closeModal();
    notify("KYC & CIBIL details updated (demo).");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600";

  return (
    <ModalShell labelledBy="kyc-modal-title">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600">
          <i className="fa-solid fa-id-card" />
        </div>
        <h3 id="kyc-modal-title" className="text-2xl font-bold text-ndfcBlue">
          Update KYC &amp; CIBIL
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Confirm identity, guarantor details and GPS consent for {current.name}.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="kycAadhaar" className="mb-1 block text-xs font-medium text-slate-700">
            Aadhaar Number (last 4 digits)
          </label>
          <input
            id="kycAadhaar"
            required
            inputMode="numeric"
            pattern="[0-9]{4}"
            maxLength={4}
            placeholder="1234"
            value={aadhaar}
            onChange={(event) => setAadhaar(event.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="kycPan" className="mb-1 block text-xs font-medium text-slate-700">
            PAN Number
          </label>
          <input
            id="kycPan"
            required
            placeholder="ABCDE1234F"
            value={pan}
            onChange={(event) => setPan(event.target.value.toUpperCase())}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="kycGuarantor" className="mb-1 block text-xs font-medium text-slate-700">
            Government Employee Guarantor
          </label>
          <input
            id="kycGuarantor"
            required
            value={guarantor}
            onChange={(event) => setGuarantor(event.target.value)}
            className={inputClass}
          />
        </div>
        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={gpsConfirmed}
            onChange={(event) => setGpsConfirmed(event.target.checked)}
            className="mt-0.5"
          />
          I confirm GPS location tracking ({current.gps}) for verification.
        </label>
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          Save KYC &amp; CIBIL Details
        </button>
      </form>
    </ModalShell>
  );
}

export function Modals() {
  const { modal } = useApp();

  if (!modal) return null;
  if (modal === "portal") return <PortalModal />;
  if (modal === "loan") return <LoanModal />;
  if (modal === "payment") return <PaymentModal />;
  if (modal === "contract") return <ContractModal />;
  return <KycModal />;
}
