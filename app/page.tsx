"use client";

import { useState, useMemo } from "react";
import {
  Diamond,
  Calculator,
  Printer,
  Plus,
  Trash2,
  FileText,
  CreditCard,
  ImagePlus,
  X,
} from "lucide-react";

interface LineItem {
  id: number;
  description: string;
  amount: number;
}

const CURRENCIES = ["USD", "EUR", "GBP", "INR", "CAD", "AUD", "JPY", "CNY", "CHF", "BRL"];

const TODAY = new Date().toISOString().split("T")[0];
const DUE_DATE = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
  .toISOString()
  .split("T")[0];

function AInput({ wrapperClassName = '', ...props }: React.InputHTMLAttributes<HTMLInputElement> & { wrapperClassName?: string }) {
  return <input {...props} className={`${props.className || ''} ${wrapperClassName}`} />;
}

function ASelect({ wrapperClassName = '', children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { wrapperClassName?: string }) {
  return <select {...props} className={`${props.className || ''} ${wrapperClassName}`}>{children}</select>;
}

export default function Home() {
  // --- STATE MANAGEMENT ---
  const [details, setDetails] = useState({
    invoiceNumber: "",
    date: TODAY,
    dueDate: DUE_DATE,
    currency: "USD",
  });

  const [sender, setSender] = useState({
    name: "",
    email: "",
  });

  const [client, setClient] = useState({
    name: "",
    email: "",
  });

  const [showBanner, setShowBanner] = useState(true);

  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: "", amount: 0 },
  ]);

  const [payment, setPayment] = useState({
    method: "",
    paymentLink: "",
  });

  const [logo, setLogo] = useState<string | null>(null);

  const [discount, setDiscount] = useState(0);

  // --- CALCULATIONS ---
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.amount, 0), [items]);
  const discountAmount = useMemo(() => subtotal * (discount / 100), [subtotal, discount]);
  const finalTotal = useMemo(() => subtotal - discountAmount, [subtotal, discountAmount]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: details.currency,
    }).format(amount);
  };

  // --- HANDLERS ---
  const handleItemChange = (
    id: number,
    field: keyof LineItem,
    value: string | number
  ) => {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addItem = () => {
    const newId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    setItems([...items, { id: newId, description: "", amount: 0 }]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  // --- REUSABLE SKEUOMORPHIC CLASSES ---
  const surfaceBase = "bg-[#25252b]";
  const raisedShadow =
    "shadow-[10px_10px_20px_#151518,-10px_-10px_20px_#353540]";
  const raisedHover =
    "hover:shadow-[12px_12px_24px_#151518,-12px_-12px_24px_#353540] transition-all duration-300";
  const pressedActive =
    "active:shadow-[inset_6px_6px_12px_#151518,inset_-6px_-6px_12px_#353540] active:text-amber-500 transition-all duration-100";
  const debossedShadow =
    "shadow-[inset_8px_8px_16px_#151518,inset_-8px_-8px_16px_#353540]";
  const inputStyle = `w-full p-4 rounded-xl ${surfaceBase} ${debossedShadow} border border-transparent focus:border-[#353540] text-gray-300 placeholder-gray-600 outline-none transition-all`;

  const staticAmberBorder = "border border-amber-800/30";

  const goldGradientText =
    "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 text-transparent bg-clip-text";
  const goldGradientBg =
    "bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700";

  // --- NEW 3D & LAYERED EFFECTS ---
  const heading3D =
    "drop-shadow-[1px_1px_0px_#92400e] drop-shadow-[2px_2px_0px_#78350f] drop-shadow-[4px_4px_10px_rgba(0,0,0,0.8)]";
  const layeredPanel =
    "relative z-10 before:absolute before:inset-0 before:translate-y-3 before:scale-[0.98] before:-z-10 before:rounded-[2rem] before:bg-gradient-to-b before:from-[#202025] before:to-[#1a1a1f] before:shadow-[10px_10px_20px_#111] after:absolute after:inset-0 after:translate-y-6 after:scale-[0.95] after:-z-20 after:rounded-[2rem] after:bg-gradient-to-b after:from-[#151518] after:to-[#111] after:shadow-[10px_10px_20px_#000]";

  return (
    <div
      className={`min-h-screen ${surfaceBase} text-gray-300 font-sans selection:bg-amber-500/30 overflow-x-hidden`}
    >
      {/* --- PRINT CSS --- */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page { margin: 0; size: auto; }
          body { background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          .print-paper { box-shadow: none !important; max-width: 100% !important; margin: 0 !important; padding: 2rem !important; border: none !important; }
          .print-full { width: 100% !important; max-width: 100% !important; position: static !important; }
          main { padding: 0 !important; margin: 0 !important; max-width: 100% !important; }
        }
      `,
        }}
      />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 no-print">
          <div
            className={`relative flex items-center justify-between px-6 py-4 rounded-[2rem] ${surfaceBase} ${raisedShadow} ${staticAmberBorder} bg-gradient-to-b from-[#2a2a32] to-[#25252b] max-w-7xl mx-auto`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${debossedShadow}`}
              >
                <Diamond size={18} className="text-amber-400" />
              </div>
              <span
                className={`font-serif text-xl font-bold ${goldGradientText} tracking-wider uppercase`}
              >
                Aura Ledger
              </span>
            </div>
            <div className="flex gap-4">
              <button
                onClick={handlePrint}
                className={`px-6 py-2 rounded-xl font-bold tracking-wide text-[#1a1a1f] ${goldGradientBg} shadow-[4px_4px_8px_#151518,-4px_-4px_8px_#353540] hover:brightness-110 active:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.4)] transition-all flex items-center gap-2`}
              >
                <Printer size={16} />
                <span className="hidden sm:inline">Export PDF</span>
              </button>
            </div>
          </div>
      </nav>

      {/* --- MAIN WORKSPACE --- */}
      <main className="max-w-7xl mx-auto pt-32 pb-32 px-6">
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start">
          {/* ==========================================
              LEFT PANEL: EDITOR (SKEUOMORPHIC)
          ========================================== */}
          <div className="w-full lg:w-[55%] space-y-12 no-print">
            <div>
              <h1
                className={`font-serif text-5xl font-bold ${goldGradientText} ${heading3D} mb-4 tracking-wide pb-2`}
              >
                Document Forge
              </h1>
              <p className="text-gray-500 text-lg">
                Enter the ledger details below to generate a pristine,
                client-ready invoice.
              </p>
            </div>

            {/* SECTION 0: COMPANY LOGO */}
            <div
              className={`p-8 rounded-[2rem] bg-gradient-to-b from-[#2a2a32] to-[#25252b] ${raisedShadow} ${staticAmberBorder} ${layeredPanel}`}
            >
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 flex items-center gap-2">
                <ImagePlus size={14} className="text-amber-500" /> Company Logo
              </h3>
              {logo ? (
                <div className="flex items-center gap-4">
                  <div className={`relative w-20 h-20 rounded-xl ${surfaceBase} ${debossedShadow} flex items-center justify-center overflow-hidden`}>
                    <img src={logo} alt="Company logo" className="max-w-full max-h-full object-contain p-1" />
                  </div>
                  <button
                    onClick={() => setLogo(null)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-[#353540]/40 ${surfaceBase} ${raisedShadow} ${pressedActive} text-gray-500 hover:text-red-400`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-[#353540]/60 hover:border-amber-600/40 cursor-pointer transition-colors`}>
                  <div className={`w-14 h-14 rounded-xl ${surfaceBase} ${debossedShadow} flex items-center justify-center shrink-0`}>
                    <ImagePlus size={22} className="text-gray-500" />
                  </div>
                  <span className="text-sm text-gray-500">Click to upload your company logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => setLogo(reader.result as string);
                      reader.readAsDataURL(file);
                      e.target.value = "";
                    }}
                  />
                </label>
              )}
            </div>

            {/* SECTION 1: FREELANCER + CLIENT DETAILS */}
            <div
              className={`p-8 rounded-[2rem] bg-gradient-to-b from-[#2a2a32] to-[#25252b] ${raisedShadow} ${staticAmberBorder} ${layeredPanel} grid grid-cols-1 md:grid-cols-2 gap-10`}
            >
              {/* Sender */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 flex items-center gap-2">
                  <Diamond size={14} className="text-amber-500" /> From (Your Info)
                </h3>
                <AInput type="text" placeholder="Your Name / Company" value={sender.name} onChange={(e) => setSender({ ...sender, name: e.target.value })} className={inputStyle} />
                <AInput type="email" placeholder="Email Address" value={sender.email} onChange={(e) => setSender({ ...sender, email: e.target.value })} className={inputStyle} />
              </div>

              {/* Client */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 flex items-center gap-2">
                  <Diamond size={14} className="text-amber-500" /> Bill To (Client)
                </h3>
                <AInput type="text" placeholder="Client Name" value={client.name} onChange={(e) => setClient({ ...client, name: e.target.value })} className={inputStyle} />
                <AInput type="email" placeholder="Client Email" value={client.email} onChange={(e) => setClient({ ...client, email: e.target.value })} className={inputStyle} />
              </div>
            </div>

            {/* SECTION 2: INVOICE INFORMATION */}
            <div
              className={`p-8 rounded-[2rem] bg-gradient-to-b from-[#2a2a32] to-[#25252b] ${raisedShadow} ${staticAmberBorder} ${layeredPanel}`}
            >
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-6 flex items-center gap-2">
                <FileText size={14} className="text-amber-500" /> Invoice Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500 pl-2">Invoice #</label>
                  <AInput type="text" value={details.invoiceNumber} onChange={(e) => setDetails({ ...details, invoiceNumber: e.target.value })} className={inputStyle} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500 pl-2">Currency</label>
                  <ASelect value={details.currency} onChange={(e) => setDetails({ ...details, currency: e.target.value })} className={inputStyle}>
                    {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </ASelect>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500 pl-2">Issue Date</label>
                  <AInput type="date" value={details.date} onChange={(e) => setDetails({ ...details, date: e.target.value })} className={`${inputStyle} [color-scheme:dark]`} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500 pl-2">Due Date</label>
                  <AInput type="date" value={details.dueDate} onChange={(e) => setDetails({ ...details, dueDate: e.target.value })} className={`${inputStyle} [color-scheme:dark]`} />
                </div>
              </div>
            </div>

            {/* SECTION 3: LINE ITEMS */}
            <div
              className={`p-8 rounded-[2rem] bg-gradient-to-b from-[#2a2a32] to-[#25252b] ${raisedShadow} ${staticAmberBorder} ${layeredPanel}`}
            >
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-6 flex items-center gap-2">
                <Calculator size={14} className="text-amber-500" /> Line Items
              </h3>

              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <AInput
                      wrapperClassName="flex-1"
                      type="text"
                      placeholder="Service Description"
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                      className={inputStyle}
                    />
                    <div className="relative w-36">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">Amt</span>
                      <AInput
                        type="number"
                        value={item.amount}
                        min="0"
                        step="0.01"
                        onChange={(e) => handleItemChange(item.id, "amount", parseFloat(e.target.value) || 0)}
                        className={`${inputStyle} pl-12`}
                      />
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className={`w-14 h-[56px] rounded-xl flex items-center justify-center shrink-0 border border-[#353540]/40 ${surfaceBase} ${raisedShadow} ${pressedActive} text-gray-500 hover:text-red-400`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Total inline */}
              <div className="mt-6 pt-6 border-t border-[#353540]/30 flex items-center justify-between">
                <button
                  onClick={addItem}
                  className={`px-8 py-4 rounded-xl font-bold tracking-wide text-gray-300 border border-[#353540]/40 ${surfaceBase} ${raisedShadow} ${raisedHover} ${pressedActive} inline-flex items-center justify-center gap-3`}
                >
                  <Plus size={18} className="text-amber-500" />
                  <span>Add Line Item</span>
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Discount</span>
                    <div className="relative w-20">
                      <AInput
                        type="number"
                        value={discount}
                        min="0"
                        max="100"
                        step="1"
                        onChange={(e) => setDiscount(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                        className={`w-full p-2 pr-7 rounded-lg text-sm ${surfaceBase} ${debossedShadow} border border-transparent focus:border-[#353540] text-gray-300 placeholder-gray-600 outline-none transition-all`}
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 font-bold uppercase tracking-wider text-sm">Total</span>
                    <span className="text-2xl font-bold text-amber-500">{formatCurrency(finalTotal)}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ==========================================
              RIGHT PANEL: LIVE PREVIEW
          ========================================== */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-32 print-full">
            <div className="mb-12 no-print">
              <h2
                className={`font-serif text-5xl font-bold ${goldGradientText} ${heading3D} mb-4 tracking-wide`}
              >
                Live Preview
              </h2>
              <p className="text-gray-500 text-lg">
                Your document updates in real-time and is ready for export.
              </p>
            </div>


            {/* Skeuomorphic Tray holding the paper */}
            <div
              className={`p-2 md:p-4 rounded-[2rem] ${surfaceBase} ${debossedShadow} ${staticAmberBorder} ${layeredPanel}`}
            >
              {/* The "Paper" Invoice */}
              <div className="print-paper bg-[#fdfdfd] rounded-sm p-5 md:p-8 text-gray-800 font-sans shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden min-h-[800px] flex flex-col">
                {/* Accent Header Bar */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-amber-600 to-amber-400"></div>

                {/* Header */}
                <header className="flex justify-between items-start mb-8 mt-4">
                  <div>
                    <h1 className="text-4xl font-serif text-gray-900 tracking-tight mb-2">INVOICE</h1>
                    <p className="text-gray-500 font-medium font-mono text-sm">{details.invoiceNumber}</p>
                  </div>
                  <div className="text-right text-sm flex items-start gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{sender.name}</h2>
                      {sender.email && <p className="text-gray-500 mt-1">{sender.email}</p>}
                    </div>
                    {logo && (
                      <img src={logo} alt="Company logo" className="max-h-[60px] max-w-[120px] object-contain" />
                    )}
                  </div>
                </header>

                {/* Parties & Meta */}
                <div className="grid grid-cols-2 gap-8 mb-10">
                  {/* Bill To */}
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Bill To:</h3>
                    <p className="font-bold text-gray-900 text-lg">{client.name}</p>
                    {client.email && <p className="text-gray-500 text-sm mt-1">{client.email}</p>}
                  </div>
                  {/* Invoice Meta */}
                  <div className="text-right space-y-3 text-sm">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Issue Date</h3>
                      <p className="text-gray-900 font-medium">{new Date(details.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Due Date</h3>
                      <p className="text-gray-900 font-medium">{new Date(details.dueDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                    </div>
                    {details.currency !== "USD" && (
                      <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Currency</h3>
                        <p className="text-gray-900 font-medium">{details.currency}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Table */}
                <div className="flex-1">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr>
                        <th className="py-3 text-xs font-bold text-gray-400 uppercase tracking-widest border-b-2 border-gray-200">Description</th>
                        <th className="py-3 text-xs font-bold text-gray-400 uppercase tracking-widest border-b-2 border-gray-200 text-right w-28">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id}>
                          <td className="py-4 border-b border-gray-100 text-gray-900 font-medium">{item.description || "-"}</td>
                          <td className="py-4 border-b border-gray-100 text-gray-900 font-medium text-right">{formatCurrency(item.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Total */}
                <div className="flex justify-end mt-8 mb-8">
                  <div className="w-full sm:w-64 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 uppercase tracking-wider">Subtotal</span>
                      <span className="text-gray-900 font-medium">{formatCurrency(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 uppercase tracking-wider">Discount ({discount}%)</span>
                        <span className="text-red-500 font-medium">-{formatCurrency(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-3 border-t-2 border-gray-900">
                      <span className="text-gray-900 font-bold uppercase tracking-wider text-sm">Total Due</span>
                      <span className="text-2xl font-bold text-amber-600">{formatCurrency(finalTotal)}</span>
                    </div>
                  </div>
                </div>

                {/* Footer: Payment Info */}
                <footer className="mt-auto pt-8 border-t border-gray-200 text-xs text-gray-500 space-y-4">
                  {payment.method && (
                    <div>
                      <h4 className="font-bold text-gray-400 uppercase tracking-widest mb-1">Payment Method</h4>
                      <p>{payment.method}</p>
                    </div>
                  )}
                  {payment.paymentLink && (
                    <div>
                      <h4 className="font-bold text-gray-400 uppercase tracking-widest mb-1">Payment Link</h4>
                      <p className="text-amber-700 underline break-all">{payment.paymentLink}</p>
                    </div>
                  )}
                </footer>
              </div>
            </div>

            {/* PAYMENT INFORMATION (right panel) */}
            <div
              className={`mt-8 p-10 rounded-[2rem] bg-gradient-to-b from-[#2a2a32] to-[#25252b] ${raisedShadow} ${staticAmberBorder} ${layeredPanel} no-print`}
            >
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-8 flex items-center gap-2">
                <CreditCard size={14} className="text-amber-500" /> Payment Information
              </h3>
              <div className="space-y-6">
                <AInput type="text" placeholder="Payment Method (e.g. Bank Transfer, PayPal)" value={payment.method} onChange={(e) => setPayment({ ...payment, method: e.target.value })} className={inputStyle} />
                <AInput type="url" placeholder="Payment Link (e.g. PayPal.me, Stripe link)" value={payment.paymentLink} onChange={(e) => setPayment({ ...payment, paymentLink: e.target.value })} className={inputStyle} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- ENGRAVED INFORMATION PLATE (SEO) --- */}
      <section className="max-w-7xl mx-auto px-6 pb-24 no-print">
          <div className={`p-8 md:p-12 rounded-[2rem] ${surfaceBase} ${debossedShadow} ${staticAmberBorder} ${layeredPanel}`}>
            {/* Section Heading */}
            <div className="text-center mb-10">
              <h2 className={`font-serif text-3xl md:text-4xl font-bold ${goldGradientText} ${heading3D} mb-3 tracking-wide pb-1`}>
                Document Forge
              </h2>
              <p className="text-gray-500 text-base tracking-wide">
                Professional Invoice Generator
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Card 1 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <FileText size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Free Invoice Generator</h3>
                <p className="text-sm text-gray-500">Create polished, professional invoices in seconds — no signup, no fees, entirely browser-based.</p>
              </div>

              {/* Card 2 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <Printer size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Export to PDF</h3>
                <p className="text-sm text-gray-500">Download your finished invoice as a crisp, print-ready PDF document with one click.</p>
              </div>

              {/* Card 3 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <Calculator size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Automatic Calculations</h3>
                <p className="text-sm text-gray-500">Line-item totals and tax-ready subtotals are computed instantly as you type.</p>
              </div>

              {/* Card 4 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <CreditCard size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Multi-Currency Support</h3>
                <p className="text-sm text-gray-500">Bill in USD, EUR, GBP, INR, and more — perfect for international freelance invoicing.</p>
              </div>

              {/* Card 5 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <Diamond size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Professional Templates</h3>
                <p className="text-sm text-gray-500">A refined, presentation-grade invoice layout designed to impress clients and win repeat work.</p>
              </div>

              {/* Card 6 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <FileText size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Custom Invoice Design</h3>
                <p className="text-sm text-gray-500">Personalize every detail — your brand, payment terms, and line items, all on a clean canvas.</p>
              </div>

              {/* Card 7 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <Calculator size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Receipt &amp; Billing Maker</h3>
                <p className="text-sm text-gray-500">Double as a receipt maker or billing statement generator for any transaction size.</p>
              </div>

              {/* Card 8 */}
              <div className={`p-6 rounded-xl ${surfaceBase} ${debossedShadow}`}>
                <CreditCard size={22} className="text-amber-500 mb-3" />
                <h3 className="text-base font-bold text-gray-300 mb-2">Payment Link Ready</h3>
                <p className="text-sm text-gray-500">Embed PayPal, Stripe, or bank transfer details so clients can pay the moment they open your invoice.</p>
              </div>
            </div>

            {/* Bottom Divider & Tagline */}
            <div className="mt-10">
              <div className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mb-6" />
              <p className="text-center text-sm text-gray-500">
                The free online invoice generator and billing tool for freelancers, contractors, and small businesses.
              </p>
            </div>
          </div>
      </section>

      {/* --- GLOBAL APP FOOTER --- */}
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

      {/* --- DATTAPAY PROMOTION STRIP --- */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 no-print">
          <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 border-t border-amber-400/40 py-3.5 px-4 flex items-center justify-center">
            {/* Diagonal sheen */}
            <div className="absolute left-0 top-0 bottom-0 w-[200px] bg-gradient-to-r from-amber-400/50 to-transparent -skew-x-12 -translate-x-4 pointer-events-none" />
            <p className="relative text-base font-semibold tracking-wide text-white">
              Stop losing money to fees. Switch to {" "}
              <a
                href="https://dattapay.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 decoration-white/60 hover:decoration-white hover:text-white transition-colors"
              >
                DattaPay
              </a>
            </p>
            <button
              onClick={() => setShowBanner(false)}
              className="absolute right-4 text-white/60 hover:text-white transition-colors text-sm"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
