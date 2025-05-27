import Link from 'next/link';

export default function ButtonTest({ href, text }) {
  return (
    <Link
      href={href}
      className="button-test flex items-center justify-center text-center h-[48px] w-[100%] min-w-[200px] max-w-[225px] p-[6px] my-[8px] rounded-md transition-colors group"
    >
      {/* Testo */}
      <span className="text-base font-bold text-[#a2a2a2] group-hover:text-[#056887] transition-colors duration-300 font-roboto">
        {text}
      </span>
    </Link>
  );
}