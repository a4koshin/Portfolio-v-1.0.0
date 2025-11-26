import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { MdEmail } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <div className="border-t-2 border-gray-200 mx-auto max-w-7xl px-4 mt-16 rounded-2xl">
      <div className="flex justify-between items-center flex-row py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            width={80}
            height={80}
            alt="Logo"
            className="w-20 h-20 md:w-32 md:h-32"
          />
        </Link>
        <p className="text-gray-500 text-center">© Abdirahman Kooshin</p>
        <div className="flex justify-center items-center gap-2 text-lg text-gray-500">
          <Link
            href="https://github.com/a4koshin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </Link>
          <Link
            href="https://www.linkedin.com/in/abdirahman-kooshin-451b45365/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ImLinkedin />
          </Link>
          <a
            href="mailto:mankajr11@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl"
          >
            <MdEmail />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
