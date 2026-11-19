"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  feesFor,
  formatINR,
  seedApplications,
  type Lang,
  type LoanApplication,
  type ModalName,
  type PortalType,
  type View,
} from "../lib/ndfc-data";
import { AppContext, useApp, type AppContextValue } from "./ndfc-context";
import WebsiteView from "./website-view";
import {
  BankDashboard,
  CustomerDashboard,
  EmployeeDashboard,
} from "./dashboards";
import { Modals } from "./modals";

const navItems = [
  { en: "Home", bn: "হোম", id: "home-hero" },
  { en: "About Us", bn: "আমাদের সম্পর্কে", id: "about-section" },
  { en: "Loan Slabs", bn: "ঋণের স্লাব", id: "loan-slabs" },
  { en: "Management", bn: "পরিচালনা পর্ষদ", id: "management-section" },
  { en: "Gallery", bn: "গ্যালারি", id: "gallery-section" },
  { en: "Registered List", bn: "নিবন্ধিত গ্রাহক", id: "customer-list-section" },
];

function TopBar() {
  const { lang, t, toggleLanguage, openPortal } = useApp();

  return (
    <div className="border-b border-blue-900 bg-ndfcBlue px-4 py-2 text-xs text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
        <div className="flex flex-wrap items-center gap-4">
          <span>
            <i className="fa-solid fa-globe mr-1 text-amber-400" /> ndfc.com
          </span>
          <span>
            <i className="fa-solid fa-envelope mr-1 text-amber-400" /> info@ndfc.com
          </span>
          <span>
            <i className="fa-solid fa-phone mr-1 text-amber-400" /> +91 9831031447
          </span>
          <span>
            <i className="fa-solid fa-location-dot mr-1 text-amber-400" /> RO: 16,
            Subodh Garden, Bansdroni, Kolkata-700070
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Toggle language"
            className="rounded bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-slate-900 transition hover:bg-amber-400"
          >
            {lang === "en" ? "বাংলা / English" : "English / বাংলা"}
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openPortal("customer")}
              className="transition hover:text-amber-300"
            >
              <i className="fa-solid fa-user-lock mr-1" />
              <span>{t("Customer Login", "গ্রাহক লগইন")}</span>
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() => openPortal("bank")}
              className="transition hover:text-amber-300"
            >
              <i className="fa-solid fa-building-columns mr-1" />
              <span>{t("Bank Login", "ব্যাংক লগইন")}</span>
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() => openPortal("employee")}
              className="transition hover:text-amber-300"
            >
              <i className="fa-solid fa-id-badge mr-1" />
              <span>{t("Employee Login", "কর্মী লগইন")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SiteHeader() {
  const { t, switchView, scrollToSection, openLoan } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => switchView("website")}
          className="flex cursor-pointer items-center gap-3 text-left"
        >
          <span className="hero-gradient flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/30 text-2xl font-bold text-amber-400 shadow-md">
            <i className="fa-solid fa-landmark" />
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight text-ndfcBlue sm:text-xl">
              NATIONAL DOMESTIC FINANCE
            </span>
            <span className="block text-xs font-medium tracking-wide text-slate-500">
              Company Limited (NDFC) | Reg. &amp; Corp. Office
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 font-medium text-sm text-slate-700 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                switchView("website");
                scrollToSection(item.id);
              }}
              className="transition hover:text-blue-700"
            >
              {t(item.en, item.bn)}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => openLoan()}
          className="gold-gradient flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 shadow-md transition hover:opacity-95"
        >
          <i className="fa-solid fa-file-invoice-dollar" />
          <span>{t("Apply For Loan", "লোনের জন্য আবেদন")}</span>
        </button>
      </div>
    </header>
  );
}

export default function NdfcApp() {
  const [lang, setLang] = useState<Lang>("en");
  const [view, setView] = useState<View>("website");
  const [modal, setModal] = useState<ModalName>(null);
  const [portalType, setPortalType] = useState<PortalType>("customer");
  const [applications, setApplications] = useState<LoanApplication[]>(
    seedApplications,
  );
  const [currentId, setCurrentId] = useState(seedApplications[0].id);
  const [loanSlab, setLoanSlab] = useState({
    label: "Class 10 Pass",
    min: 100000,
    max: 200000,
  });
  const [cibilScore, setCibilScore] = useState(seedApplications[0].cibil);
  const [toast, setToast] = useState<string | null>(null);

  const current = useMemo(
    () => applications.find((app) => app.id === currentId) ?? applications[0],
    [applications, currentId],
  );

  const t = useCallback(
    (en: string, bn: string) => (lang === "bn" ? bn : en),
    [lang],
  );

  const notify = useCallback((message: string) => setToast(message), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleLanguage = useCallback(
    () => setLang((previous) => (previous === "en" ? "bn" : "en")),
    [],
  );

  const switchView = useCallback((next: View) => {
    setView(next);
    setModal(null);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      if (view !== "website") setView("website");
      window.setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    },
    [view],
  );

  const addApplication = useCallback((application: LoanApplication) => {
    setApplications((previous) => [application, ...previous]);
    setCurrentId(application.id);
    setCibilScore(application.cibil);
  }, []);

  const updateApplication = useCallback(
    (id: string, patch: Partial<LoanApplication>) => {
      setApplications((previous) =>
        previous.map((app) => (app.id === id ? { ...app, ...patch } : app)),
      );
    },
    [],
  );

  const openPortal = useCallback((type: PortalType) => {
    setPortalType(type);
    setModal("portal");
  }, []);

  const openLoan = useCallback(
    (label?: string, min?: number, max?: number) => {
      if (label && min !== undefined && max !== undefined) {
        setLoanSlab({ label, min, max });
      }
      setModal("loan");
    },
    [],
  );

  const refreshCibil = useCallback(() => {
    const next = 650 + Math.floor(Math.random() * 140);
    setCibilScore(next);
    updateApplication(current.id, { cibil: next });
    notify(`CIBIL report refreshed. New score: ${next}`);
  }, [current.id, notify, updateApplication]);

  const openModal = useCallback(
    (next: Exclude<ModalName, null>) => setModal(next),
    [],
  );
  const closeModal = useCallback(() => setModal(null), []);

  const completePayment = useCallback(
    (mode: string) => {
      updateApplication(current.id, {
        payment: "Paid",
        status: "Sanctioned",
      });
      setModal(null);
      notify(
        `${mode} payment of ${formatINR(feesFor(current.amount).total)} recorded. Loan marked as sanctioned (demo).`,
      );
    },
    [current, notify, updateApplication],
  );

  const value: AppContextValue = {
    lang,
    t,
    toggleLanguage,
    view,
    switchView,
    scrollToSection,
    applications,
    current,
    addApplication,
    updateApplication,
    cibilScore,
    refreshCibil,
    modal,
    portalType,
    loanSlab,
    openPortal,
    openLoan,
    openModal,
    closeModal,
    completePayment,
    notify,
  };

  return (
    <AppContext.Provider value={value}>
      <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-800">
        <TopBar />
        <SiteHeader />
        {view === "website" && <WebsiteView />}
        {view === "customer" && <CustomerDashboard />}
        {view === "bank" && <BankDashboard />}
        {view === "employee" && <EmployeeDashboard />}
        <Modals />
        {toast && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-[60] max-w-sm rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm text-white shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-circle-check mt-0.5 text-emerald-400" />
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="ml-2 text-slate-400 hover:text-white"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
