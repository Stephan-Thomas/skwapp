"use client";
import Link from "next/link";
import { useState } from "react";

type NavbarProps = {
  position?: "fixed" | "relative" | "absolute" | "sticky";
  // onOpenModal: () => {
  //   setIsOpen = true;
  // };
};

export default function Navbar({ position = "fixed" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className={`${position} top-0 left-0 w-screen z-50 bg-white shadow-md text-black p-4 sm:p-6 md:flex md:justify-between md:items-center`}
    >
      <div className="container mx-auto flex justify-between items-center z-40">
        <a href="" className="text-2xl font-bold">
          Skwapp
        </a>
        <div className="`${isOpen?'flex':'hidden'} flex-col md:flex-row`">
          <Link href="/" className="mx-2 hover:text-green-300">
            Home
          </Link>
          <Link href="/explore" className="mx-2 hover:text-green-300">
            Explore
          </Link>
          <Link href="/seller" className="mx-2 hover:text-green-300">
            Become a Seller
          </Link>
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="mx-2 hover:text-green-300"
          >
            Sign Up
          </Link>

          <Link href="/join" className="mx-2 hover:text-green-300">
            Join
          </Link>
        </div>
      </div>

      <div className="md:hidden flex items-center">
        <button
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        ></button>
      </div>
    </nav>
  );
}
