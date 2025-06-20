// components/ImageHoverCard.tsx

import React from "react";

type Props = {
  image: string;
  title: string;
  description?: string;
};

export function ImageHoverCard({
  image,
  title,
  description = "Some descriptive text goes here.",
}: Props) {
  return (
    <div className="group relative w-[300px] h-[250px] overflow-hidden rounded-lg cursor-pointer">
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 z-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 ease-in-out group-hover:opacity-0 z-10" />

      {/* Text */}
      <div className="absolute inset-0 flex items-center justify-center text-white text-center px-4 z-20">
        <div>
          <h2 className="text-2xl font-bold mb-2">{title}</h2>
          <p className="text-md">{description}</p>
        </div>
      </div>
    </div>
  );
}
