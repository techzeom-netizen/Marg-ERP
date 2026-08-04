"use client";

import React, { useState } from "react";
import {
  FaArrowRight,
  FaBarcode,
  FaBuilding,
  FaCheckCircle,
  FaChevronDown,
  FaCloud,
  FaCreditCard,
  FaFileInvoice,
  FaGlobeAsia,
  FaHeadset,
  FaMobileAlt,
  FaPlay,
  FaReceipt,
  FaRupeeSign,
  FaShieldAlt,
  FaShoppingCart,
  FaStar,
  FaStore,
  FaTruck,
  FaUsers,
  FaWarehouse,
  FaWhatsapp,
} from "react-icons/fa";

const stats = [
  ["20 Billion+", "Invoices Processed Per Year"],
  ["100 Billion$", "Transactions Processed Per Year"],
  ["50%", "Pharma & FMCG Runs On Marg ERP"],
  ["1 Million+", "Businesses Served Worldwide"],
  ["850+", "Sales & Support Centers"],
  ["8500+", "Sales & Service Professionals"],
];

const categories = [
  {
    title: "Retail Software",
    icon: FaStore,
    items: ["Pharmacy", "POS", "Supermarket", "Jewellery", "Restaurant", "Garment", "Kirana/Grocery", "Bookstore"],
  },
  {
    title: "Distribution Software",
    icon: FaTruck,
    items: ["Pharma & Healthcare", "FMCG", "Automobile", "Warehouse", "Mandi", "Textile", "Import/Export"],
  },
  {
    title: "Manufacturing Software",
    icon: FaBuilding,
    items: ["Pharmaceutical", "Food & Beverage", "Automobile", "Textile", "Assembling", "Electronics"],
  },
  {
    title: "Corporate ERP",
    icon: FaWarehouse,
    items: ["Retail Chain", "Supply Chain", "SFA", "ERP Solution", "Pharma ERP", "Payroll"],
  },
];

const features = [
  ["GST Billing & Return Filing", "Create GST invoices, e-way bills, GSTR reports and file returns with fewer manual steps.", FaFileInvoice],
  ["Easy Accounting", "Track payments, ledgers, expenses, balance sheets and day-to-day accounts from one place.", FaReceipt],
  ["Inventory Management", "Control stock, expiry, reorder points, schemes and barcode movement across locations.", FaWarehouse],
  ["WhatsApp Invoices", "Send bills, statements and payment links directly to customers through WhatsApp.", FaWhatsapp],
  ["Payment Reconciliation", "Collect digital payments and reconcile bill-by-bill transactions quickly.", FaCreditCard],
  ["Barcode Management", "Generate, scan and centralize product details for faster and more accurate billing.", FaBarcode],
  ["Cloud Access", "Access business reports, stock and invoices securely from branch, office or mobile.", FaCloud],
  ["ERP-to-ERP Ordering", "Let retailers order directly from distributor ERP with live stock, rates and schemes.", FaShoppingCart],
];

const apps = [
  ["eRetail", "For retail customers", "Place orders, compare supplier stock and track invoices."],
  ["eOrder", "For field salesman", "Capture orders, collections and sales activity from the field."],
  ["eOwner", "For business owners", "Monitor sales, outstanding, stock and financial reports."],
  ["SFAXpert", "Sales force automation", "Plan visits, track teams and improve distribution workflows."],
];

const plans = [
  ["Marg ERP Nano", "₹5,550", ["Nano 1.0 to 4.0", "1 user rights", "Extra users available"]],
  ["Basic Edition", "₹10,300", ["Limited edition", "1 user full rights", "GST billing & accounting"]],
  ["Silver Edition", "₹13,900", ["1 full user", "1 view-only user", "Inventory and reports"]],
  ["Gold Edition", "₹26,000", ["Advanced controls", "Multi-user ready", "Best for growing teams"]],
];

const faqs = [
  ["What is Marg ERP?", "Marg ERP is billing, inventory, accounting and GST software for retail, distribution and manufacturing businesses."],
  ["Can it handle GST billing?", "Yes. The platform supports GST invoicing, return filing, e-way bills and e-invoicing workflows."],
  ["Is it suitable for small businesses?", "Yes. The plans and workflows are built for small and medium businesses that need fast billing and stock control."],
  ["Does it support mobile apps?", "Yes. Apps such as eRetail, eOrder and eOwner help customers, sales teams and owners work on the go."],
];

const Hero = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="bg-white text-slate-900">
      <section className="relative overflow-hidden bg-[#f7fbff]">
        <div className="border-b border-slate-200 bg-white">
          <div className="containerMax flex h-14 items-center justify-between px-4 text-sm text-slate-600">
            <div className="hidden items-center gap-6 md:flex">
              <span className="font-semibold text-[#d91f2b]">Marg ERP 9+</span>
              <span>GST Billing to Filing</span>
              <span>1 Million+ satisfied users</span>
            </div>
            <div className="flex w-full items-center justify-between gap-3 md:w-auto">
              <span className="inline-flex items-center gap-2"><FaHeadset className="text-[#d91f2b]" /> 011-30969600</span>
              <button className="rounded bg-[#d91f2b] px-4 py-2 text-xs font-bold uppercase text-white">Request Demo</button>
            </div>
          </div>
        </div>

        <div className="containerMax grid min-h-[620px] items-center gap-10 px-4 py-12 lg:grid-cols-[1fr_0.95fr] lg:py-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded border border-[#d91f2b]/20 bg-white px-4 py-2 text-sm font-semibold text-[#d91f2b] shadow-sm">
              <FaGlobeAsia /> Empowering Businesses, Enabling Better India Through IT
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-[#11284b] sm:text-5xl lg:text-6xl">
              India&apos;s No. 1 Billing & Accounting Software
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Manage GST billing, inventory, accounting, e-invoicing, payments and ERP-to-ERP ordering with a complete business software suite for retail, distribution and manufacturing.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 rounded bg-[#d91f2b] px-7 py-4 font-bold text-white shadow-lg shadow-red-200 transition hover:bg-[#b71923]">
                Request For Free Demo <FaArrowRight />
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded border border-[#11284b] bg-white px-7 py-4 font-bold text-[#11284b] transition hover:bg-slate-50">
                <FaPlay /> Download Now
              </button>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 text-center">
              {["Retail", "Distribution", "Manufacturing"].map((item) => (
                <div key={item} className="rounded border border-slate-200 bg-white p-3 text-sm font-bold text-[#11284b] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-bold uppercase text-[#d91f2b]">Live ERP Dashboard</p>
                  <h2 className="text-xl font-extrabold text-[#11284b]">Marg ERP 9+</h2>
                </div>
                <div className="rounded bg-green-100 px-3 py-1 text-xs font-bold text-green-700">Online</div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Sales", "₹8.4L", "Today"],
                  ["Stock", "12,845", "Items"],
                  ["GST", "Ready", "Return"],
                ].map(([label, value, sub]) => (
                  <div key={label} className="rounded border border-slate-200 bg-[#f8fafc] p-4">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#11284b]">{value}</p>
                    <p className="text-xs text-slate-500">{sub}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded border border-slate-200">
                {["Paracetamol 500mg", "Rice Premium 25kg", "Printed Kurti XL", "LED Panel 24W"].map((product, index) => (
                  <div key={product} className="grid grid-cols-[1fr_90px_90px] border-b border-slate-100 px-4 py-3 text-sm last:border-b-0">
                    <span className="font-semibold text-slate-700">{product}</span>
                    <span className="text-slate-500">Qty {42 - index * 7}</span>
                    <span className="font-bold text-green-700">Billed</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[58, 78, 44, 88, 66, 52, 92, 71].map((height, index) => (
                  <div key={index} className="flex h-24 items-end rounded bg-slate-100 px-2">
                    <div className="w-full rounded-t bg-[#d91f2b]" style={{ height: `${height}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#11284b] py-8 text-white">
        <div className="containerMax grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-6">
          {stats.map(([value, label]) => (
            <div key={label} className="border-l border-white/20 pl-4">
              <p className="text-2xl font-extrabold">{value}</p>
              <p className="mt-1 text-sm text-blue-100">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="containerMax px-4 py-16">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-[#d91f2b]">Drive your business with Marg ERP</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#11284b]">Software for every business category</h2>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={category.title}
                onClick={() => setActiveCategory(index)}
                className={`flex items-center gap-3 rounded border p-4 text-left font-bold transition ${
                  activeCategory === index ? "border-[#d91f2b] bg-red-50 text-[#d91f2b]" : "border-slate-200 bg-white text-[#11284b] hover:border-[#d91f2b]/50"
                }`}
              >
                <Icon />
                {category.title}
              </button>
            );
          })}
        </div>
        <div className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-[#f8fafc] p-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories[activeCategory].items.map((item) => (
            <div key={item} className="flex items-center gap-2 rounded bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm">
              <FaCheckCircle className="text-[#d91f2b]" /> {item}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#f7fbff] py-16">
        <div className="containerMax px-4">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wide text-[#d91f2b]">Find Better Solutions Build Better Products</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#11284b]">Complete control from billing to business growth</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map(([title, copy, Icon]) => (
              <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded bg-red-50 text-[#d91f2b]">
                  <Icon />
                </div>
                <h3 className="text-lg font-extrabold text-[#11284b]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="containerMax grid gap-10 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[#d91f2b]">Integrated Mobile Apps</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#11284b]">Run your business from the counter, field or phone</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Marg-style workflows connect retailers, sales teams, owners and distributors so orders, stock, rates, outstanding and reports remain visible everywhere.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 rounded bg-[#11284b] px-6 py-3 font-bold text-white">
            Know More <FaArrowRight />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {apps.map(([name, audience, copy]) => (
            <div key={name} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded bg-[#11284b] text-white">
                <FaMobileAlt />
              </div>
              <h3 className="text-xl font-extrabold text-[#11284b]">{name}</h3>
              <p className="text-sm font-bold text-[#d91f2b]">{audience}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-[#11284b] py-16 text-white">
        <div className="containerMax px-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-red-200">Simple & Affordable Pricing</p>
              <h2 className="mt-2 text-3xl font-extrabold">Choose the edition that fits your business</h2>
            </div>
            <div className="rounded bg-white/10 px-4 py-3 text-sm">India & South Asia pricing. 18% GST extra.</div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {plans.map(([name, price, points]) => (
              <article key={name} className="rounded-lg border border-white/15 bg-white p-5 text-slate-900 shadow-xl">
                <h3 className="text-xl font-extrabold text-[#11284b]">{name}</h3>
                <p className="mt-3 text-3xl font-extrabold text-[#d91f2b]">{price}<span className="text-sm text-slate-500">/</span></p>
                <div className="mt-5 space-y-3">
                  {points.map((point) => (
                    <p key={point} className="flex items-center gap-2 text-sm text-slate-600"><FaCheckCircle className="text-green-600" /> {point}</p>
                  ))}
                </div>
                <button className="mt-6 w-full rounded border border-[#d91f2b] px-4 py-3 font-bold text-[#d91f2b]">View More</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="containerMax grid gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[#d91f2b]">What Our Clients Have to Say</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#11284b]">Trusted by retailers, distributors and manufacturers</h2>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex gap-1 text-yellow-400">{Array.from({ length: 5 }).map((_, index) => <FaStar key={index} />)}</div>
            <p className="mt-4 leading-7 text-slate-600">
              Billing, stock and GST work became much faster. We can see outstanding, purchase entries and inventory without switching between tools.
            </p>
            <p className="mt-4 font-extrabold text-[#11284b]">Amit Sharma</p>
            <p className="text-sm text-slate-500">Pharmacy Owner, Jaipur</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[#d91f2b]">Frequently Asked Questions</p>
          <div className="mt-5 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#11284b]">
                  {question}
                  <FaChevronDown className="shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
