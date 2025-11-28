"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineMenuAlt4, HiOutlineMinus } from "react-icons/hi";
import { navigation } from "../constant/data";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const toggleMenuHandler = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto flex justify-between items-center w-auto backdrop-blur-sm border border-gray-200/80 rounded-full px-6 py-2 shadow-lg shadow-blue-500/5 hover:shadow-blue-500/10 transition-all duration-300">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo.svg"
              height={80}
              width={80}
              alt="Logo"
              className="w-9 h-9 transition-transform duration-300 group-hover:scale-110"
            />
          </Link>

          <button
            className="transition-all duration-300 hover:scale-105"
            onClick={toggleMenuHandler}
          >
            {isOpen ? (
              <HiOutlineMinus className="size-8 text-blue-500 bg-blue-300/20 backdrop-blur-sm border border-gray-200/60 rounded-lg p-1.5 shadow-sm" />
            ) : (
              <HiOutlineMenuAlt4 className="size-8 text-blue-500 bg-blue-300/20 backdrop-blur-sm border border-gray-200/60 rounded-lg p-1.5 shadow-sm" />
            )}
          </button>
        </div>

        {isOpen && (
          <div
            ref={menuRef}
            className="absolute top-14 right-0 mt-2 w-40 py-3 bg-white/95 backdrop-blur-xl border border-gray-200/60 shadow-2xl shadow-blue-500/10 rounded-2xl animate-in fade-in-50 slide-in-from-top-2 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-3 mx-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#007bff] to-blue-600 text-white shadow-lg shadow-blue-500/25"
                      : "text-gray-700 hover:text-[#007bff] hover:bg-blue-50/80 hover:scale-105"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
