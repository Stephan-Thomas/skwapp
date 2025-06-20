"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import { Facebook } from "lucide-react";
import { Instagram } from "lucide-react";
import { Linkedin } from "lucide-react";
import { Twitter } from "lucide-react";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <footer className="bg-white shadow-md text-gray-500 flex md:justify-between md:items-center">
      <div className="flex flex-col justify-between w-full mx-5 md:flex-row items-center z-40 h-fit p-3">
        <a href="#" className="text-2xl font-bold">
          Skwapp
        </a>
        <div className="flex">
          <Link
            href="/"
            className="mx-2 hover:bg-gray-600 hover:text-white hover:rounded-full p-1"
          >
            <Facebook />
          </Link>
          <Link
            href="/explore"
            className="mx-2 hover:bg-gray-600 hover:text-white hover:rounded-full p-1"
          >
            <Instagram />
          </Link>
          <Link
            href="/seller"
            className="mx-2 hover:bg-gray-600 hover:text-white hover:rounded-full p-1"
          >
            <Linkedin />
          </Link>
          <Link
            href="/signin"
            className="mx-2 hover:bg-gray-600 hover:text-white hover:rounded-full p-1"
          >
            <Twitter />
          </Link>
          <div className="flex">
            <p className="hover:bg-gray-600 hover:text-white hover:rounded-full p-1">
              {"\u20A6"} NGN
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
