"use client";

import { Link } from "@heroui/react";
import Image from "next/image";
import logoImg from "@/Images/logo2.png";

function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: [
        { label: "Job discovery", href: "#" },
        { label: "Worker AI", href: "#" },
        { label: "Companies", href: "#" },
        { label: "Salary data", href: "#" },
      ],
    },
    {
      title: "Navigations",
      links: [
        { label: "Help center", href: "#" },
        { label: "Career library", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Brand Guideline", href: "#" },
        { label: "Newsroom", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { label: "f", href: "#" },
    { label: "p", href: "#" },
    { label: "in", href: "#" },
  ];

  return (
    <footer className="w-full bg-black/80 backdrop-blur-md border-t border-zinc-700 text-white">
      {/* Main Footer */}
      <div className="px-6 md:px-12 py-10 border-b border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Logo + Description */}
          <div className="md:col-span-5">
            <div className="relative w-36 h-12 mb-10">
              <Image
                src={logoImg}
                alt="Career Connect Logo"
                
                className="object-contain object-left"
              />
            </div>

            <p className="max-w-sm text-sm leading-7 text-zinc-400">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Footer Links */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="mb-5 text-sm font-semibold text-cyan-400">
                  {section.title}
                </h3>

                <ul className="space-y-4">
                  {section.links.map((item, i) => (
                    <li key={i}>
                      <Link
                        href={item.href}
                        className="text-sm text-zinc-400 hover:text-cyan-400 transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="px-6 md:px-12 py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                aria-label={item.label}
                className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 border border-zinc-700 text-sm font-bold text-white hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Copyright + Policies */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center text-sm text-zinc-500">
            <p>Copyright 2026 — Career Hunt</p>

            <div className="hidden sm:block h-4 w-px bg-cyan-700"></div>

            <div className="flex items-center gap-2">
              <Link
                href="#"
                className="text-sm text-zinc-500 hover:text-cyan-400 transition"
              >
                Terms & Policy
              </Link>
              <span>-</span>
              <Link
                href="#"
                className="text-sm text-zinc-500 hover:text-cyan-400 transition"
              >
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;