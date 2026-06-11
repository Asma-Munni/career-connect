"use client";

import { useState } from "react";
import { Button} from "@heroui/react";
import Image from "next/image";
import logoImg from "@/Images/logo2.png";
import { useSession, signOut } from "@/lib/auth-client";
import Link from "next/link";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {data:session, isPending} =useSession();
  console.log("Session data:", session, "is pending:", isPending);
 const user = session?.user;
 const handleSignOut = async()=>{
await signOut();
 }

  const liItems = [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Companies", href: "/companies" },
    { label: "Pricing", href: "/plans" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-zinc-700">
      <header className="flex items-center justify-between px-6 md:px-12 h-20">
        {/* Logo */}
        <div className="relative w-32 h-12 mb-6">
          
          <Link
          href="/"
          ><Image 
         
          src={logoImg} alt="Logo"  className="object-contain " /></Link>
          
        </div>

        {/* Desktop Menu + Action Buttons */}
        <div className="hidden md:flex items-center gap-6">
          {/* Menu Items */}
          <ul className="flex items-center gap-8 text-white font-semibold">
            {liItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="text-white hover:text-cyan-400 transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Vertical Divider */}
          <div className="h-8 w-px bg-cyan-700"></div>

          {/* Buttons */}
          {
          user? 
          <>
          Hi, {user.name}! 
          <Button 
          onClick={handleSignOut}
          className="px-4 py-2 rounded-lg font-semibold text-white border border-zinc-700 hover:bg-cyan-500 hover:border-cyan-500 transition">Sign Out</Button>
          </>
          :
          (<Link
            href="/auth/signin"
            className="px-4 py-2 rounded-lg font-semibold text-white border border-zinc-700 hover:bg-cyan-500 hover:border-cyan-500 transition"
          >
            Sign In
          </Link>)}
          <Link
            href="/auth/signup"
            className="px-6 py-2 rounded-lg font-semibold bg-cyan-500 text-black hover:bg-cyan-400 transition"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-zinc-900 transition"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-zinc-700 bg-black/95 backdrop-blur-md">
          <ul className="flex flex-col p-6 gap-4 text-white font-medium">
            {liItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="block py-2 hover:text-cyan-400 transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <div className="h-px w-full bg-zinc-700 my-2"></div>
            </li>

            <li>
              <Link
                href="/auth/signin"
                className="block py-2 rounded-lg text-center border border-zinc-700 hover:bg-cyan-500 hover:border-cyan-500 transition"
              >
                Sign In
              </Link>
            </li>

            <li>
              <Link
                href={`/auth/signup?redirect=${redirectTo}`}
                className="block py-2 rounded-lg text-center bg-cyan-500 text-black hover:bg-cyan-400 transition"
              >
                Create An Account
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;