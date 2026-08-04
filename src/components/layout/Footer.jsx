"use client";

import React from "react";
import Link from "next/link";
import { FaEnvelope, FaFacebookF, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#071d3c] text-white">
      <div className="containerMax grid gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded bg-[#d91f2b] text-2xl font-black">M</span>
            <div>
              <p className="text-2xl font-black leading-6">Marg ERP</p>
              <p className="text-sm text-blue-100">India&apos;s billing & accounting software</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-blue-100">
            Marg ERP is an all-in-one software solution for GST billing, inventory management, accounting and business automation for retail, distribution and manufacturing teams.
          </p>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, index) => (
              <a key={index} href="#" className="flex h-10 w-10 items-center justify-center rounded bg-white/10 transition hover:bg-[#d91f2b]" aria-label="Social link">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-extrabold">Products</h3>
          <div className="grid gap-2 text-sm text-blue-100">
            <Link href="/#products">Retail Software</Link>
            <Link href="/#products">Distribution Software</Link>
            <Link href="/#products">Manufacturing Software</Link>
            <Link href="/#pricing">Pricing</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-extrabold">Contact</h3>
          <div className="space-y-3 text-sm text-blue-100">
            <p className="flex gap-3"><FaMapMarkerAlt className="mt-1 text-[#d91f2b]" /> Marg House, Wazirpur Press Area, Delhi-110035</p>
            <a href="tel:01130969600" className="flex gap-3"><FaPhoneAlt className="mt-1 text-[#d91f2b]" /> 011-30969600</a>
            <a href="mailto:support@margerp.com" className="flex gap-3"><FaEnvelope className="mt-1 text-[#d91f2b]" /> support@margerp.com</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-blue-100">
        &copy; 2026 Marg ERP page recreation. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
