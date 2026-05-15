import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTelegramPlane } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-black/90 text-slate-400 relative z-10 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LOGO & Description */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-2xl font-bold text-white">
            DENT<span className="text-indigo-500">AL</span>
          </Link>
          <p className="text-sm text-slate-400">
            Zamonaviy texnologiyalar asosida yuz-jag‘ jarrohligi va stomatologik
            xizmatlar. Sifat, aniqlik va ishonch — bizning ustuvor yo‘limiz.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="flex flex-col gap-2">
          <h4 className="text-white font-semibold mb-2">Tezkor havolalar</h4>
          <Link href="/#home" className="hover:text-white transition-colors">
            Asosiy sahifa
          </Link>
          <Link href="/#services" className="hover:text-white transition-colors">
            Xizmatlar
          </Link>
          <Link href="/#advantages" className="hover:text-white transition-colors">
            Nega biz?
          </Link>
          <Link href="/#contact" className="hover:text-white transition-colors">
            Bog‘lanish
          </Link>
        </div>

        {/* CONTACT & SOCIALS */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold mb-2">
            Biz bilan bog‘laning
          </h4>
          <p className="text-sm">Telefon: +998 90 278 78 77</p>
          <p className="text-sm">Telegram: @Bzilolaa</p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-2">
            <Link
              href="#"
              className="text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <FaFacebookF size={18} />
            </Link>
            <Link
              href="#"
              className="text-slate-400 hover:text-pink-500 transition-colors"
            >
              <FaInstagram size={18} />
            </Link>
            <Link
              href="#"
              className="text-slate-400 hover:text-sky-400 transition-colors"
            >
              <FaTelegramPlane size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} DENTAL. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
