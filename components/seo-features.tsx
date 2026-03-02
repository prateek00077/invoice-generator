import { Zap, TrendingUp, Palette, LockOpen } from "lucide-react";
import {
  surfaceBase,
  debossedShadow,
  staticAmberBorder,
  layeredPanel,
  goldGradientText,
  goldGradientBg,
  heading3D,
} from "@/lib/styles";

const whyItems = [
  {
    icon: TrendingUp,
    title: "Get Paid Faster",
    desc: "Professional invoices with clear payment terms and embedded payment links reduce average collection time.",
  },
  {
    icon: Palette,
    title: "Branding on Point",
    desc: "Add your logo, colors, and business details for a polished look that reinforces your brand with every invoice.",
  },
  {
    icon: LockOpen,
    title: "No Account Needed",
    desc: "Start invoicing immediately — no sign-up, no subscription. Everything runs in your browser, 100% free.",
  },
];

const howSteps = [
  {
    num: 1,
    title: "Enter Details",
    desc: "Fill in your business name, client info, and invoice number.",
  },
  {
    num: 2,
    title: "Itemize Services",
    desc: "Add line items with descriptions, quantities, and rates.",
  },
  {
    num: 3,
    title: "Set Terms",
    desc: "Choose currency, tax rate, due date, and payment instructions.",
  },
  {
    num: 4,
    title: "Download & Send",
    desc: "Export a print-ready PDF and send it to your client instantly.",
  },
];

export default function SeoFeatures() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24 no-print">
      <div
        className={`p-8 md:p-12 rounded-[2rem] ${surfaceBase} ${debossedShadow} ${staticAmberBorder} ${layeredPanel}`}
      >
        {/* Section 1: Hero */}
        <div className="text-center">
          <h2
            className={`font-serif text-3xl md:text-4xl font-bold ${goldGradientText} ${heading3D} mb-4 tracking-wide pb-1`}
          >
            Generate Professional Invoices in Seconds
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Skip the spreadsheets and generic templates. Create polished,
            branded invoices that make you look professional and help you get
            paid faster.
          </p>
          <a
            href="#top"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl ${goldGradientBg} text-gray-900 font-bold text-sm tracking-wide hover:brightness-110 transition-all`}
          >
            <Zap size={16} />
            Create Your Invoice
          </a>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent my-10" />

        {/* Section 2: Why Use */}
        <div>
          <h3
            className={`font-serif text-2xl md:text-3xl font-bold ${goldGradientText} ${heading3D} mb-3 tracking-wide pb-1`}
          >
            Why use our Invoice Generator?
          </h3>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-3xl">
            Built for freelancers, contractors, and small business owners who
            need to send clean, professional invoices without the overhead of
            expensive accounting software.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {whyItems.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full ${surfaceBase} ${debossedShadow} flex items-center justify-center`}
                >
                  <item.icon size={18} className="text-amber-500" />
                </div>
                <div>
                  <h4 className="text-gray-300 font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent my-10" />

        {/* Section 3: How To */}
        <div>
          <h3
            className={`font-serif text-2xl md:text-3xl font-bold ${goldGradientText} ${heading3D} mb-8 tracking-wide pb-1`}
          >
            How to create a professional invoice
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {howSteps.map((step) => (
              <div
                key={step.num}
                className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow} flex items-start gap-4`}
              >
                <div
                  className={`flex-shrink-0 w-9 h-9 rounded-full ${goldGradientBg} flex items-center justify-center`}
                >
                  <span className="text-gray-900 font-bold text-sm">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h4 className="text-gray-300 font-bold mb-1">{step.title}</h4>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Divider & Tagline */}
        <div className="mt-10">
          <div className="h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent mb-6" />
          <p className="text-center text-sm text-gray-500">
            The free online invoice generator for freelancers, contractors, and
            small businesses.
          </p>
        </div>
      </div>
    </section>
  );
}
