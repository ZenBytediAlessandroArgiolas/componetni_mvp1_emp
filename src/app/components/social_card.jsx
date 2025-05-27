import React from "react";

export default function SocialCard({ socials }) {
  return (
    <div className="flex space-x-4">
      {socials.map(({ href, imgSrc, alt }, index) => (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-110"
          aria-label={alt}
        >
          <img
            src={imgSrc}
            alt={alt}
            className="w-8 h-8"
          />
        </a>
      ))}
    </div>
  );
}