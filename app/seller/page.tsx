"use client";

import React from "react";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { ImageHoverCard } from "../components/ImageHover";
import { images } from "../data/Jobs";
import Testimonials from "../components/Testimonials";
import Dropdown from "../components/Dropdown";
import Footer from "../components/Footer";
import { Signup } from "../components/Signup";
// import { useState } from "react";

const page = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  return (
    <div className="h-screen w-screen m-0">
      <header>
        {/* <Navbar position="relative" onOpenModal={handleOpenModal} /> */}
        <Navbar position="relative" onOpenModal={handleOpenModal} />
      </header>
      <main>
        <section className="bg-black text-white w-screen h-[80vh] flex relative">
          <article className="bg-opacity-50 z-30 w-full h-full flex flex-col justify-between items-center">
            <div className="flex flex-col mt-64 justify-center items-center">
              <h1 className="text-5xl font-bold mb-4">Work Your Way</h1>
              <p className="text-xl mb-6">
                You bring the skill. We'll make earning easy.
              </p>
              <button className="px-6 py-2 bg-white text-black rounded-md hover:bg-gray-200">
                Become a Seller
              </button>
            </div>
            <div className="bg-gray-300/50 w-full">
              <ul className="flex justify-evenly items-center w-full p-8">
                <li className="flex flex-col items-center space-y-1">
                  <p className="text-2xl">A Gig is Bought Every</p>
                  <h1 className="text-5xl">4 sec</h1>
                </li>
                <li className="flex flex-col items-center space-y-1">
                  <p className="text-2xl">Transactions</p>
                  <h1 className="text-5xl">50M+</h1>
                </li>
                <li className="flex flex-col items-center space-y-1">
                  <p className="text-2xl">Price Range</p>
                  <h1 className="text-5xl">
                    {"\u20A6"}1,000 - {"\u20A6"}500,000
                  </h1>
                </li>
              </ul>
            </div>
          </article>
          <video
            autoPlay
            loop
            muted
            className="fixed z0 h-[80vh] w-screen object-cover bg-black/40"
          >
            <source
              src="https:sg.fiverrcdn.com/packages_lp/cover_video.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </section>

        {/* rest of the page */}
        <section className="bg-white relative z-10">
          <article>
            <h1>Join our growing freelance community</h1>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ml-6 mr-6">
              {images.map((img, i) => (
                <li key={i}>
                  <ImageHoverCard image={img.pic} title={img.title} />
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-gray-300 h-80 flex flex-col justify-evenly p-8 mt-10">
            <h1 className="text-gray-950 text-4xl text-center font-semibold">
              How it Works
            </h1>
            <div className="text-gray-500">
              <ul className="flex justify-evenly gap-10">
                <li className="flex flex-col items-center">
                  <img src="#" alt="" />
                  <h1 className="text-2xl text-gray-700">1. Create a Gig</h1>
                  <p className="text-center">
                    Sign up for free, set up your Gig, and offer your work to
                    our global audience.
                  </p>
                </li>
                <li className="flex flex-col items-center">
                  <img src="#" alt="" />
                  <h1 className="text-2xl text-gray-700">
                    2. Deliver great work
                  </h1>
                  <p className="text-center">
                    Get notified when you get an order and use our system to
                    discuss details with customers.
                  </p>
                </li>
                <li className="flex flex-col items-center">
                  <img src="#" alt="" />
                  <h1 className="text-2xl text-gray-700">3. Get paid</h1>
                  <p className="text-center">
                    Get paid on time, every time. Payment is available for
                    withdrawal as soon as it clears.
                  </p>
                </li>
              </ul>
            </div>
          </article>
          <article>
            <h1>Buyer stories</h1>
            <ul>
              <Testimonials />
            </ul>
          </article>
          <article className="bg-[#f4f5fc] text-black flex flex-col justify-center items-center pt-20">
            <h1 className="text-5xl">FAQS</h1>
            <Dropdown />
          </article>
          <section className="bg-white flex flex-col justify-evenly items-center h-48">
            <h3 className="text-gray-400 text-3xl">
              Sign up and create your first Gig today
            </h3>
            <button className="text-black p-5 bg-green-400">Get Started</button>
          </section>
        </section>
      </main>

      <Footer />
      {isModalOpen && (
        <Signup
          onClose={handleCloseModal}
          // energy={{ price: 0.12, type: 'Solar' }}  // if you need it
        />
      )}
    </div>
  );
};

export default page;
