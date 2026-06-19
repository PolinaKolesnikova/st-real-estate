"use client";

import { useState } from "react";

import Image from "next/image";

type Props = {
  images: string[];
  title: string;
};

export default function PropertyGallery({
  images,
  title,
}: Props) {
  const [activeImage, setActiveImage] =
    useState(images[0]);

  return (
    <div className="mb-10 md:mb-14">
      {/* MAIN IMAGE */}
      <div
        className="
          mb-4

          overflow-hidden

          border
          border-[#908E8E]/15

          bg-[#161619]

          md:mb-5
        "
      >
        <Image
          src={activeImage}
          alt={title}
          width={1400}
          height={700}
          className="
            h-[240px]
            w-full

            object-cover

            sm:h-[320px]

            md:h-[620px]
          "
        />
      </div>

      {/* THUMBNAILS */}
      <div
        className="
          grid
          grid-cols-2

          gap-3

          sm:grid-cols-4
          sm:gap-4
        "
      >
        {images.slice(0, 8).map((image) => {
          const isActive =
            activeImage === image;

          return (
            <button
              key={image}
              type="button"
              onClick={() =>
                setActiveImage(image)
              }
              className={`
                overflow-hidden

                border

                transition-all
                duration-300

                ${isActive
                  ? "border-[#E5C27A]"
                  : "border-[#908E8E]/15"
                }
              `}
            >
              <Image
                src={image}
                alt={title}
                width={300}
                height={200}
                className="
                  h-[90px]
                  w-full

                  object-cover

                  sm:h-[120px]

                  md:h-[160px]
                "
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}