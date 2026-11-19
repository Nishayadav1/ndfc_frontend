import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "National Domestic Finance Company Limited (NDFC) | Official Portal",
  description:
    "Official portal of National Domestic Finance Company Limited (NDFC) for domestic business loans, eligibility slabs, dashboards and loan applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-amber-200 selection:text-amber-900">
        {children}
      </body>
    </html>
  );
}
