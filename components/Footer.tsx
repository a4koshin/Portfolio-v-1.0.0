"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { MdEmail } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <div className=" border-t-2 border-gray-900/10 mx-auto max-w-7xl px-4 mt-16 rounded-4xl">
      <div className="flex justify-between items-center flex-row py-6">
        <Link href="/" className="flex items-center group">
          <Image
            src="/logo.png"
            width={80}
            height={80}
            alt="Abdirahman Kooshin - Logo"
            className="w-16 h-16 md:w-20 md:h-20 transition-all duration-300 group-hover:scale-110"
          />
        </Link>

        <p className="text-gray-500 text-sm md:text-base font-medium">
          © 2024 Abdirahman Kooshin
        </p>

        <div className="flex justify-center items-center gap-4 text-gray-500">
          <Link
            href="https://github.com/a4koshin"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200/60 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow-md group"
          >
            <FaGithub className="text-lg group-hover:text-[#007bff] transition-colors duration-300" />
          </Link>

          <Link
            href="https://www.linkedin.com/in/abdirahman-kooshin-451b45365/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200/60 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow-md group"
          >
            <ImLinkedin className="text-lg group-hover:text-[#007bff] transition-colors duration-300" />
          </Link>

          <a
            href="mailto:mankajr11@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-gray-50 border border-gray-200/60 hover:bg-white hover:border-gray-300 hover:text-gray-800 transition-all duration-300 hover:scale-110 hover:shadow-md group"
          >
            <MdEmail className="text-lg group-hover:text-[#007bff] transition-colors duration-300" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
