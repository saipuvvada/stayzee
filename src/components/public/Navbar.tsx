
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#EDE8DC] bg-[#FFFDF8]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center">
          <img
            src="/images/stayzee-logo.png"
            alt="StaYZee — Your PG. Our Digital Touch."
            className="h-12 w-auto object-contain transition group-hover:opacity-90 sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#templates" className="text-sm font-bold text-[#596459] transition hover:text-[#F0785D]">
            Templates
          </Link>
          <Link href="#how-it-works" className="text-sm font-bold text-[#596459] transition hover:text-[#F0785D]">
            How it works
          </Link>
          <Link href="#enquiry" className="text-sm font-bold text-[#596459] transition hover:text-[#F0785D]">
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-full bg-[#244B3D] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#35634F]"
          >
            Get your website <ArrowUpRight size={16} />
          </Link>
        </div>

        <Link
          href="#templates"
          aria-label="Explore templates"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EDE0] text-[#244B3D] md:hidden"
        >
          <Menu size={21} />
        </Link>
      </div>
    </header>
  );
}
