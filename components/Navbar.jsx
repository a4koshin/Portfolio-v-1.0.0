'use client'
import React, { useState, useEffect, useRef } from "react";
import  Link from "next/link";
import { navigation } from "@/constant/data";
import { HiOutlineMenuAlt4, HiOutlineMinus } from "react-icons/hi";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenuHandler = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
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
    <nav className="fixed top-4 right-4 md:right-[312px] flex justify-between items-center w-auto  backdrop-blur-md border border-gray-200 rounded-full z-50 px-6 py-1">
      <div className="flex items-center justify-between w-full gap-8">
        <Link
          href={"/"}
          onClick={() => setIsOpen(false)}
          className="flex items-center relative"
        >
          <Image src= "/logo.png" alt="Logo" width={80}height={80} className="w-9 h-9 " />
        </Link>
        <button className="relative z-50" onClick={toggleMenuHandler}>
          {isOpen ? (
            <HiOutlineMinus className="size-8 text-gray-800 bg-gray-500/10 backdrop:blur-sm border border-gray-200 rounded-md px-2 py-2" />
          ) : (
            <HiOutlineMenuAlt4 className="size-8 text-gray-800 bg-gray-500/10 backdrop:blur-sm border border-gray-200 rounded-md px-2 py-2" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-12 right-[0px] mt-4 w-40 h-auto py-2 bg-white backdrop-blur-md p-4 flex flex-col items-center space-y-4 shadow-lg z-40 rounded-2xl border border-white/30"
          onClick={(e) => e.stopPropagation()}
        >
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-md font-medium bg-blue-500 px-6 py-2 rounded-md text-white"
                  : "text-md font-medium text-gray-600 hover:text-blue-500"
              }
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
