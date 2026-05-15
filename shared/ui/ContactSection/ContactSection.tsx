import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaRegSmile } from "react-icons/fa";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-white via-sky-50 to-blue-50"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-200/30 blur-[140px]" />
        <div className="absolute bottom-10 right-0 h-[320px] w-[320px] rounded-full bg-blue-200/30 blur-[120px]" />
      </div>

      {/* HEADER */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
          Qabulga yoziling
        </h2>
        <p className="mt-4 text-gray-600 sm:text-lg">
          Savollaringiz bormi yoki qabulga yozilmoqchimisiz? Biz bilan bog‘laning —
          mamnuniyat bilan yordam beramiz.
        </p>
      </div>

      {/* CONTACT CARDS */}
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-3">
        {/* PHONE */}
        <div className="group flex flex-col items-center text-center p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl transition-all duration-300 hover:-translate-y-2">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <FaPhoneAlt size={22} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            Telefon orqali
          </h3>
          <p className="text-gray-600">+998 90 278 78 77</p>
          <span className="mt-2 text-sm text-cyan-600">
            Har kuni 09:00 – 20:00
          </span>
        </div>

        {/* TELEGRAM */}
        <div className="group flex flex-col items-center text-center p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl transition-all duration-300 hover:-translate-y-2">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <FaEnvelope size={22} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            Telegram orqali
          </h3>
          <p className="text-gray-600">@Bzilolaa</p>
          <span className="mt-2 text-sm text-cyan-600">
            Tezkor javob beramiz
          </span>
        </div>

        {/* LOCATION */}
        <div className="group flex flex-col items-center text-center p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl transition-all duration-300 hover:-translate-y-2">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <FaMapMarkerAlt size={22} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            Klinikamiz manzili
          </h3>
          <p className="text-gray-600 text-sm">
            A. Navoiy ko‘chasi, “Al-Marva” tilla buyumlar do‘koni, 2-qavat
          </p>
        </div>
      </div>

      {/* MAP */}
      <div className="mt-16 max-w-6xl mx-auto overflow-hidden rounded-3xl shadow-xl">
        <iframe
          className="h-[360px] w-full border-0"
          loading="lazy"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d230.3909589281185!2d71.66226092303081!3d40.99210409447865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bb4bfe8f04f581%3A0x908611741992c0fe!2z0YPQu9C40YbQsCDQkNC70LjRiNC10YAg0J3QsNCy0L7QuCA50JAsIDE2MDEwMCwg0J3QsNC80LDQvdCz0LDQvSwg0J3QsNC80LDQvdCz0LDQvdGB0LrQsNGPINC-0LHQu9Cw0YHRgtGMLCDQo9C30LHQtdC60LjRgdGC0LDQvQ!5e0!3m2!1sru!2s!4v1769593421403!5m2!1sru!2s"
        ></iframe>
      </div>
    </section>
  );
}
