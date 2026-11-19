"use client";

import { createContext, useContext } from "react";
import type {
  Lang,
  LoanApplication,
  ModalName,
  PortalType,
  View,
} from "../lib/ndfc-data";

export interface AppContextValue {
  lang: Lang;
  t: (en: string, bn: string) => string;
  toggleLanguage: () => void;
  view: View;
  switchView: (view: View) => void;
  scrollToSection: (id: string) => void;
  applications: LoanApplication[];
  current: LoanApplication;
  addApplication: (application: LoanApplication) => void;
  updateApplication: (id: string, patch: Partial<LoanApplication>) => void;
  cibilScore: number;
  refreshCibil: () => void;
  modal: ModalName;
  portalType: PortalType;
  loanSlab: { label: string; min: number; max: number };
  openPortal: (type: PortalType) => void;
  openLoan: (label?: string, min?: number, max?: number) => void;
  openModal: (modal: Exclude<ModalName, null>) => void;
  closeModal: () => void;
  completePayment: (mode: string) => void;
  notify: (message: string) => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside <NdfcApp>.");
  }
  return context;
}
