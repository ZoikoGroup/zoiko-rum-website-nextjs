"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ContractCtaBanner() {
  return (
    <section className="w-full bg-[#F5F5F4] py-12 lg:py-16">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative bg-gray-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-[0px_30px_60px_-20px_rgba(15,21,27,0.25)] flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-[640px]">
            <h2 className="text-white text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-3">
              Ready to streamline your<br className="hidden sm:inline" /> professional agreements?
            </h2>
            <p className="text-gray-400 text-base font-normal leading-7">
              Create transparent, audit-ready contracts that keep teams aligned
              from first scope to final delivery.
            </p>
          </div>

          <div className="flex flex-col sm:flex-col items-stretch sm:items-center gap-3.5 flex-shrink-0">
            <Link
              href="/signup"
              className="px-25 py-3.5 bg-teal-800 hover:bg-teal-700 text-white text-sm font-semibold rounded-[10px] text-center transition-colors shadow-sm"
            >
              Create an Agreement
            </Link>
            <Link
              href="/request-demo"
              className="px-25 py-3.5 border border-slate-700 hover:bg-slate-800 text-white text-sm font-semibold rounded-[10px] text-center transition-colors"
            >
              Contact Enterprise Sales
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
