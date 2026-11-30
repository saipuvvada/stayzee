
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#102D27] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-sm transition hover:opacity-95"
            >
              <img
                src="/images/stayzee-logo.png"
                alt="StaYZee — Your PG. Our Digital Touch."
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
              Beautiful, affordable websites for PG owners, hostels and
              coliving spaces. Make your property stand out online.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://www.instagram.com/" aria-label="Instagram" className="rounded-xl bg-white/10 p-3 transition hover:bg-[#FF795C]">
                <Instagram size={18} />
              </a>
              <a href="https://wa.me/" aria-label="WhatsApp" className="rounded-xl bg-white/10 p-3 transition hover:bg-[#FF795C]">
                <MessageCircle size={18} />
              </a>
              <a href="mailto:saipuvvada12@gmail.com" aria-label="Email" className="rounded-xl bg-white/10 p-3 transition hover:bg-[#FF795C]">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD18A]">Explore</h3>
            <div className="mt-6 space-y-4 text-sm text-white/65">
              <Link className="block transition hover:text-white" href="/#templates">Website templates</Link>
              <Link className="block transition hover:text-white" href="/#how-it-works">How it works</Link>
              <Link className="block transition hover:text-white" href="/order">Get a website</Link>
              <Link className="block transition hover:text-white" href="/#enquiry">Contact us</Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD18A]">Let's connect</h3>
            <p className="mt-6 text-sm leading-7 text-white/65">
              Have a PG, hostel or coliving property? Let's build its online identity.
            </p>
            <Link
              href="/#enquiry"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF795C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ff9079]"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} StaYZee. All rights reserved.</p>
          <p>Your PG. Our Digital Touch.</p>
        </div>
      </div>
    </footer>
  );
}
