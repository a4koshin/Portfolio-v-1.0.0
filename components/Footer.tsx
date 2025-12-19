"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { MdEmail } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <footer className="mx-auto max-w-7xl px-4 mt-20 border-t border-gray-200  rounded-2xl">
      <div className="flex justify-between items-center py-6">
        <Link href="/" className="flex items-center group">
          <Image
            src="/logo.png"
            width={80}
            height={80}
            alt="Kooshin Logo"
            className="w-16 h-16 md:w-20 md:h-20 transition-all duration-300 group-hover:scale-110"
          />
        </Link>

        {/* <p className="text-gray-500 text-sm md:text-base font-medium">
          © {new Date().getFullYear()} Abdirahman Kooshin
        </p> */}
        <p className="text-gray-500 text-sm md:text-base font-medium">
          © {new Date().getFullYear()} Abdirahman Kooshin
        </p>

        <div className="flex items-center gap-4 text-gray-500">
          <Link
            href="https://github.com/a4koshin"
            target="_blank"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow group"
          >
            <FaGithub className="text-lg group-hover:text-[#007bff]" />
          </Link>

          <Link
            href="https://www.linkedin.com/in/abdirahman-kooshin-451b45365/"
            target="_blank"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow group"
          >
            <ImLinkedin className="text-lg group-hover:text-[#007bff]" />
          </Link>

          <a
            href="mailto:mankajr11@gmail.com"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow group"
          >
            <MdEmail className="text-lg group-hover:text-[#007bff]" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
