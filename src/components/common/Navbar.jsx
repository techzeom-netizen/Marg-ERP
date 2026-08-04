"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaBars, FaHeadset, FaTimes, FaWhatsapp } from "react-icons/fa";

const links = ["Products", "Solutions", "Features", "Pricing", "FAQ"];

export function Navbar() {
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const goHome = () => {
    router.push("/");
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  };

  return (
    <nav className="w-full border-b border-slate-200 bg-white/95 text-slate-900 shadow-sm backdrop-blur-xl">
      <div className="containerMax flex h-16 items-center justify-between px-4">
        <button onClick={goHome} className="flex items-center gap-3 text-left" aria-label="Marg ERP home">
          <span className="flex h-11 w-11 items-center justify-center rounded bg-[#d91f2b] text-xl font-black text-white">M</span>
          <span>
            <span className="block text-xl font-black leading-5 text-[#11284b]">Marg ERP</span>
            <span className="text-xs font-semibold text-slate-500">Billing | Inventory | Accounting</span>
          </span>
        </button>

        <div className="hidden items-center gap-7 text-sm font-bold text-[#11284b] lg:flex">
          {links.map((link) => (
            <a key={link} href={`/#${link.toLowerCase()}`} className="transition hover:text-[#d91f2b]">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:01130969600" className="inline-flex items-center gap-2 rounded border border-slate-200 px-4 py-2 text-sm font-bold text-[#11284b]">
            <FaHeadset className="text-[#d91f2b]" /> 011-30969600
          </a>
          <a href="https://wa.me/918271927132" className="inline-flex items-center gap-2 rounded bg-[#0e9e76] px-5 py-2.5 text-sm font-bold text-white">
            <FaWhatsapp /> Free Demo
          </a>
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded bg-[#11284b] text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="containerMax grid gap-3">
            {links.map((link) => (
              <a key={link} href={`/#${link.toLowerCase()}`} className="rounded border border-slate-200 px-4 py-3 font-bold text-[#11284b]">
                {link}
              </a>
            ))}
            <a href="https://wa.me/918271927132" className="rounded bg-[#d91f2b] px-4 py-3 text-center font-bold text-white">
              Request For Free Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
