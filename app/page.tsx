import InvoiceApp from "@/components/invoice-app";
import SeoFeatures from "@/components/seo-features";
import AppFooter from "@/components/app-footer";
import { surfaceBase } from "@/lib/styles";

export default function Home() {
  return (
    <div
      className={`min-h-screen ${surfaceBase} text-gray-300 font-sans selection:bg-amber-500/30 overflow-x-hidden`}
    >
      <InvoiceApp />
      <SeoFeatures />
      <AppFooter />
    </div>
  );
}
