import React from "react";

export default function ButtonCard({ href, title, subtitle, arrowSrc, arrowAlt, bottomImgSrc, bottomImgAlt }) {
  return (
    <a href={href} className="bg-[#d9d9d9] rounded-[11px] block p-4 group">
      <div className="flex items-center justify-between">
        {/* Colonna sinistra con testi */}
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <h3 className="text-md text-gray-600">{subtitle}</h3>
        </div>
        {/* Colonna destra con immagine */}
        <div>
          <img
            src={arrowSrc}
            alt={arrowAlt}
            className="w-12 h-12 transition-transform duration-300 ease-in-out group-hover:translate-x-2"
          />
        </div>
      </div>
      {/* immagine sotto */}
      <div className="mt-4">
        <img src={bottomImgSrc} alt={bottomImgAlt} className="w-full rounded-md" />
      </div>
    </a>
   
  );
}