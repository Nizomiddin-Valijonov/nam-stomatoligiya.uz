import Image from "next/image";
import React from "react";

interface NewsCardProps {
  img: string;
  date: string;
  title: string;
  description: string;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  img,
  date,
  title,
  description,
}) => {
  return (
    <div
      className="
        group flex flex-col rounded-2xl bg-bg/60 overflow-hidden
        transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl
        w-full sm:w-auto
      "
    >
      {/* IMAGE */}
      <div className="relative h-56 w-full">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 text-center">
        <span className="text-xs text-secondary">{date}</span>
        <h3 className="mt-2 text-xl font-semibold text-text-primary group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-2 text-text-muted text-sm sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
};
