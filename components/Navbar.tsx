"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navigation } from "../constant/data";
import Image from "next/image";
import { easeApple } from "@/components/motion";

const navLinkClass = (isActive: boolean) =>
  [
    "px-3 sm:px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300 whitespace-nowrap",
    isActive
      ? "text-[#017BFF] underline underline-offset-8 decoration-2 decoration-[#017BFF]"
      : "text-gray-700 hover:text-[#017BFF]",
  ].join(" ");

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const toggleMenuHandler = () => setIsOpen(!isOpen);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-5 pointer-events-none">
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 pointer-events-auto cursor-default"
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <motion.nav
        className={`relative z-20 pointer-events-auto flex items-center w-auto max-w-full border rounded-full px-5 sm:px-7 transition-colors duration-500 ${
          isScrolled
            ? "backdrop-blur-xl bg-white/70 border-gray-200/80 shadow-lg shadow-gray-900/5"
            : "backdrop-blur-sm bg-transparent border-gray-200/80"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          paddingTop: isScrolled ? 6 : 10,
          paddingBottom: isScrolled ? 6 : 10,
        }}
        transition={{ duration: 0.8, ease: easeApple }}
      >
        <Link href="/" className="flex items-center group shrink-0">
          <motion.div animate={{ scale: isScrolled ? 0.88 : 1 }} transition={{ duration: 0.5, ease: easeApple }}>
            <Image
              src="/logo.svg"
              height={80}
              width={80}
              alt="Logo"
              className="w-9 h-9 transition-transform duration-300 group-hover:scale-110"
            />
          </motion.div>
        </Link>

        {!isOpen && (
          <button
            className="ml-7 sm:ml-8 shrink-0 transition-all duration-300"
            onClick={toggleMenuHandler}
            aria-expanded={isOpen}
            aria-label="Open navigation"
          >
            <HiOutlineMenuAlt4 className="size-8 text-blue-500 bg-blue-300/20 backdrop-blur-sm border border-gray-200/60 rounded-lg p-1.5" />
          </button>
        )}

        <div
          className={`grid transition-[grid-template-columns] duration-300 ease-out ${
            isOpen ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
          }`}
        >
          <div className="overflow-hidden min-w-0">
            <div
              className={`flex items-center gap-1 sm:gap-2 transition-all duration-300 ease-out ${
                isOpen
                  ? "ml-7 sm:ml-8 opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4 pointer-events-none"
              }`}
            >
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={navLinkClass(isActive)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
