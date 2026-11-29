import { ReactNode } from "react";
import Footer from "@/components/global/Footer";
import UniversalHeader from "@/components/global/header/UniversalHeader";

export default function LayoutCompany({ children }: { children: ReactNode }) {
  return (
    <div className="ledger min-h-dvh">
      <UniversalHeader role="Company" />
      <main id="top" className="w-full">{children}</main>
      <Footer />
    </div>
  );
}
