"use client";

import { useState } from "react";
// import { FaMinus, FaPlus } from 'react-icons/fa6';
import { faqs1 } from "../data/Jobs";
import { faqs2 } from "../data/Jobs";

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenItem((prev) => (prev === index ? null : index));
  };

  return (
    <div className="font-manrope text-black flex justify-center items-center gap-y-3 px-1 md:px-10 my-20 md:my-28 w-full">
      <div className="flex flex-col gap-5 w-11/12 md:w-1/2">
        {faqs1.map((faq, index) => (
          <div
            key={index}
            onClick={() => handleToggle(index)}
            className={`border-[#1717171F] bg-white rounded-xl flex justify-between px-4 py-3 md:py-5 w-full cursor-pointer relative overflow-hidden transition-all duration-300 ${
              openItem === index ? "h-[170px]" : "md:h-[80px] xl:h-[70px]"
            } ${index === faqs1.length - 1 ? "border-b-[2px]" : ""}`}
            style={{
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <div className="text-left w-11/12 space-y-3">
              <h3 className="font-semibold text-[15px] md:text-[14px] xl:text-[18px]">
                {faq.head}
              </h3>
              {openItem === index && <p className="text-[13px]">{faq.body}</p>}
            </div>
            <div className="size-6 text-[20px] self-start flex items-center absolute right-3 top-4 md:top-6">
              {/* {openItem === index ? <FaMinus /> : <FaPlus />} */}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-5 w-11/12 md:w-1/2">
        {faqs2.map((faq, index) => (
          <div
            key={index + 4}
            onClick={() => handleToggle(index + 4)}
            className={`border-[#1717171F] bg-white rounded-xl flex justify-between px-4 py-3 md:py-5 w-full cursor-pointer relative overflow-hidden transition-all duration-300 ${
              openItem === index + 4 ? "h-[170px]" : "md:h-[80px] xl:h-[70px]"
            } ${index + 4 === faqs2.length - 1 ? "border-b-[2px]" : ""}`}
            style={{
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <div className="text-left w-11/12 space-y-3">
              <h3 className="font-semibold text-[15px] md:text-[14px] xl:text-[18px]">
                {faq.head}
              </h3>
              {openItem === index + 4 && (
                <p className="text-[13px]">{faq.body}</p>
              )}
            </div>
            <div className="size-6 text-[20px] self-start flex items-center absolute right-3 top-4 md:top-6">
              {/* {openItem === index ? <FaMinus /> : <FaPlus />} */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
