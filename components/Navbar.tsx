"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineMenuAlt4, HiOutlineMinus } from "react-icons/hi";
import { navigation } from "../constant/data";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const toggleMenuHandler = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="fixed top-4 right-4 md:right-[312px] flex justify-between items-center w-auto backdrop-blur-md border border-gray-200 rounded-full z-50 px-6 py-1">
      <div className="flex items-center justify-between w-full gap-8">
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center relative"
        >
          <Image
            src="/logo.svg"
            height={80}
            width={80}
            alt="Logo"
            className="w-9 h-9"
          />
        </Link>
        <button className="relative z-50" onClick={toggleMenuHandler}>
          {isOpen ? (
            <HiOutlineMinus className="size-8 text-gray-800 bg-gray-500/10 backdrop-blur-sm border border-gray-200 rounded-md px-2 py-2" />
          ) : (
            <HiOutlineMenuAlt4 className="size-8 text-gray-800 bg-gray-500/10 backdrop-blur-sm border border-gray-200 rounded-md px-2 py-2" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-12 right-0 mt-4 w-40 h-auto py-2 bg-white backdrop-blur-md p-4 flex flex-col items-center space-y-4 shadow-lg z-40 rounded-2xl border border-white/30"
          onClick={(e) => e.stopPropagation()}
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-md font-medium px-6 py-2 rounded-md ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-blue-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
