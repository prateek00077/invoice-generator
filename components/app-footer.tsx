import { Diamond } from "lucide-react";
import {
  debossedShadow,
  goldGradientText,
} from "@/lib/styles";

export default function AppFooter() {
  return (
    <footer className="border-t border-[#151518] bg-[#202025] pt-12 pb-18 px-6 no-print shadow-[0_-10px_30px_rgba(0,0,0,0.5)] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${debossedShadow}`}
          >
            <Diamond size={18} className="text-amber-500" />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-serif text-2xl font-bold ${goldGradientText} tracking-wider uppercase leading-none`}
            >
              Aura Ledger
            </span>
            <span className="text-[10px] text-gray-500 tracking-widest uppercase mt-1 font-bold">
              Professional Billing Tool
            </span>
          </div>
        </div>

        <p className="text-gray-500 text-sm text-center">
          &copy; {new Date().getFullYear()} Aura Design Studio. All rights
          reserved.
          <br />
          <span className="text-xs text-gray-600">
            Built with precision and tactile soul.
          </span>
        </p>

        <div className="flex gap-6 text-sm font-bold tracking-widest uppercase text-gray-500">
          <a
            href="#"
            className="hover:text-amber-400 transition-colors"
          >
            Privacy
          </a>
          <a
            href="#"
            className="hover:text-amber-400 transition-colors"
          >
            Terms
          </a>
          <a
            href="#"
            className="hover:text-amber-400 transition-colors"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
