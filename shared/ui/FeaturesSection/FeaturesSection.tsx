import {
  FaTooth,
  FaTeethOpen,
  FaUserMd,
  FaShieldAlt,
  FaSmileBeam,
  FaClock,
} from "react-icons/fa";

const FEATURES = [
  {
    icon: <FaSmileBeam size={24} />,
    title: "Og‘riqsiz tish davolash",
    description:
      "Zamonaviy anestesiya va ilg‘or usullar yordamida tishlar og‘riqsiz davolanadi.",
  },
  {
    icon: <FaUserMd size={24} />,
    title: "Tajribali ayol vrach",
    description:
      "Malakali va mehribon ayol stomatologimiz har bir bemorga individual yondashuv asosida xizmat ko‘rsatadi.",
  },

  {
    icon: <FaUserMd size={24} />,
    title: "Implantatsiya xizmati",
    description:
      "Yuoqori sifatli implantlar yordamida yo‘qolgan tishlarni qayta tiklaymiz.",
  },
  {
    icon: <FaTeethOpen size={24} />,
    title: "Keramika va cirkon qoplamalar",
    description:
      "Tabiiy ko‘rinishga ega, mustahkam va uzoq xizmat qiladigan qoplamalar.",
  },
  {
    icon: <FaShieldAlt size={24} />,
    title: "Protezlash",
    description:
      "Funktsional va estetika prottezlar bilan qulay ovqatlanishni ta’minlaymiz.",
  },
  {
    icon: <FaClock size={24} />,
    title: "Tez va ishonchli xizmat",
    description:
      "Qabul va muolajalar o‘z vaqtida, aniq rejaga asoslanib amalga oshiriladi.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="advantages"
      className="relative overflow-hidden bg-gradient-to-b from-white to-sky-50 py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-200/30 blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-200/30 blur-[140px]" />
      </div>

      {/* HEADER */}
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Nima uchun aynan biz?
        </h2>
        <p className="mt-4 text-gray-600 sm:text-lg">
          Sog‘lom tishlar, chiroyli tabassum va ishonchli natija — bizning
          asosiy maqsadimiz.
        </p>
      </div>

      {/* GRID */}
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center rounded-2xl bg-white/70 p-8 text-center backdrop-blur transition-all duration-500 hover:-translate-y-3 hover:shadow-xl"
          >
            {/* ICON */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-cyan-600 transition-all duration-500 group-hover:bg-cyan-600 group-hover:text-white">
              {feature.icon}
            </div>

            {/* TITLE */}
            <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-cyan-600">
              {feature.title}
            </h3>

            {/* DESC */}
            <p className="text-sm text-gray-600">{feature.description}</p>

            {/* LINE */}
            <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-60 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
