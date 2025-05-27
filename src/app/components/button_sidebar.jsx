import Link from 'next/link';

export default function ButtonSidebar({ href, text, imgSrc, alt }) {
  return (
    <Link
      href={href}
      className="flex items-center h-[53px] w-[100%] p-[6px] my-[8px] text-gray-800 rounded-md transition-colors group"
    >
      {/* Cerchio dietro icona */}
      <div className="w-[38px] h-[38px] bg-[#d9d9d9] p-2 rounded-full flex items-center justify-center mr-3">
        <img
          src={imgSrc}
          alt={alt}
          className="w-[36px] h-[36px] group-hover:brightness-125"
        />
      </div>
      {/* Testo */}
      <span className="text-[1.5em] group-hover:underline font-medium" style={{ fontFamily: 'Helvetica' }}>
  {text}
</span>
    </Link>
  );
}