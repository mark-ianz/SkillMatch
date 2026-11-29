import { ReactNode } from "react";
import UniversalHeader from "@/components/global/header/UniversalHeader";
import Footer from "@/components/global/Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="ledger min-h-dvh">
      <UniversalHeader role="Applicant" />
      <main id="top" className="w-full">{children}</main>
      <Footer />
    </div>
  );
}
