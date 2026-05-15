import {
  FaTooth,
  FaTeethOpen,
  FaUserMd,
  FaXRay,
  FaShieldAlt,
  FaSmileBeam,
  FaTools,
} from "react-icons/fa";

const SERVICES = [
  {
    icon: <FaShieldAlt size={36} />,
    title: "Sterillik va xavfsizlik",
    description:
      "Barcha asboblar steril holatda bo‘ladi, har bir bemor uchun alohida tayyorlanadi. Xavfsizlik — ustuvor.",
  },
  {
    icon: <FaSmileBeam size={36} />,
    title: "Og‘riqsiz tish davolash",
    description:
      "Zamonaviy ukollar va aniq usullar yordamida tish davolash og‘riqsiz va xotirjam tarzda amalga oshiriladi.",
  },
  {
    icon: <FaTooth size={36} />,
    title: "Tish qo‘yish (implant yoki sun’iy tish)",
    description:
      "Yo‘qolgan tish o‘rniga tabiiy ko‘rinishga ega, mustahkam va uzoq xizmat qiladigan tish qo‘yiladi.",
  },
  {
    icon: <FaTeethOpen size={36} />,
    title: "Zamaska qilish (tishni tiklash)",
    description:
      "Sinib ketgan yoki yeyilgan tishlar maxsus materiallar yordamida tiklanadi va tabiiy shaklga keltiriladi.",
  },
  {
    icon: <FaUserMd size={36} />,
    title: "Yuz-jag‘ jarrohligi",
    description:
      "Qiyin holatlarda tish va jag‘ bilan bog‘liq jarrohlik amaliyotlari tajribali shifokor tomonidan bajariladi.",
  },
  {
    icon: <FaXRay size={36} />,
    title: "Aniq tekshiruv va diagnostika",
    description:
      "Rentgen va zamonaviy uskunalar yordamida muammo aniqlanadi va davolash rejasi oldindan belgilanadi.",
  },
  {
    icon: <FaTools size={36} />,
    title: "Zamonaviy texnikalar bilan davolash",
    description:
      "Klinikamizda so‘nggi texnologiyalar va yangi uskunalar qo‘llanilib, sifatli natija ta’minlanadi.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-32 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-white via-sky-50 to-blue-50"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-200/30 blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-blue-200/30 blur-[140px]" />
      </div>

      {/* HEADER */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
          Bizning xizmatlar
        </h2>
        <p className="mt-4 text-gray-600 sm:text-lg">
          Sog'lom tishlar, chiroyli tabassum va ishonchlik natija — biz taklif qiladigon asosiy qadriyatlar.
        </p>
      </div>

      {/* ALTERNATING CARDS */}
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`
                group flex flex-col sm:flex-row items-center gap-8 p-10 sm:p-14 rounded-3xl
                bg-white/70 backdrop-blur-xl shadow-xl transition-all duration-500
                hover:-translate-y-4 hover:shadow-2xl
                ${isEven ? "sm:flex-row" : "sm:flex-row-reverse"}
              `}
            >
              {/* ICON */}
              <div
                className="
                  flex-none rounded-full
                  bg-gradient-to-tr from-cyan-100 to-blue-100
                  p-8 text-cyan-600 text-4xl
                  transition-all duration-500
                  group-hover:from-cyan-500 group-hover:to-blue-500
                  group-hover:text-white
                "
              >
                {service.icon}
              </div>

              {/* CONTENT */}
              <div className="text-center sm:text-left max-w-md">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-cyan-600">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
