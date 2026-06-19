import Image from "next/image";
import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const navigation = [
  {
    title: "Главная",
    href: "/",
  },
  {
    title: "Каталог",
    href: "/catalog",
  },
  {
    title: "О компании",
    href: "/about",
  },
  {
    title: "Контакты",
    href: "/contacts",
  },
];

export function Footer() {
  return (
    <footer
      className="
        border-t
        border-[#908E8E]/20

        bg-[#161619]
      "
    >
      <div className="mx-auto max-w-[1180px] px-4">
        {/* TOP */}
        <div
          className="
            flex
            flex-col

            gap-12

            py-[50px]

            lg:flex-row
            lg:justify-between
            lg:gap-0
            lg:py-[70px]
          "
        >
          {/* LEFT */}
          <div className="max-w-full lg:max-w-[320px]">
            <div className="mb-6 flex items-center gap-4">
              <Image
                src="/images/logo-icon.png"
                alt="ST Real Estate"
                width={48}
                height={48}
                style={{
                  width: "48px",
                  height: "auto",
                }}
              />

              <Image
                src="/images/logo-text.png"
                alt="ST Real Estate"
                width={180}
                height={40}
                style={{
                  width: "180px",
                  height: "auto",
                }}
              />
            </div>

            <p
              className="
                max-w-full

                text-[15px]
                leading-[1.8]

                text-[#908E8E]
              "
            >
              Эксклюзивная недвижимость Москвы
              и Подмосковья с полным сопровождением
              сделок.
            </p>
          </div>

          {/* NAV */}
          <div>
            <h3
              className="
                mb-6

                text-[15px]
                font-semibold

                text-[#E5C27A]
              "
            >
              Навигация
            </h3>

            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="
                    text-[15px]
                    text-[#908E8E]

                    transition-colors
                    duration-300

                    hover:text-[#E5C27A]
                  "
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACTS */}
          <div className="max-w-full lg:max-w-[360px]">
            <h3
              className="
                mb-6

                text-[15px]
                font-semibold

                text-[#E5C27A]
              "
            >
              Контакты
            </h3>

            <div className="space-y-5">
              {/* PHONES */}
              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-[2px] text-[#E5C27A]"
                />

                <div
                  className="
                    text-[15px]
                    leading-[1.8]

                    text-[#908E8E]
                  "
                >
                  +7 (495) 200-85-85
                  <br />
                  +7 (926) 174-74-37
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-[2px] text-[#E5C27A]"
                />

                <p
                  className="
                    text-[15px]

                    text-[#908E8E]
                  "
                >
                  info@stnedv.ru
                </p>
              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-[2px] text-[#E5C27A]"
                />

                <p
                  className="
                    text-[15px]
                    leading-[1.8]

                    text-[#908E8E]
                  "
                >
                  пгт. Свердловский,
                  <br />
                  ул. Заречная, д. 9, пом. 1
                </p>
              </div>

              {/* SOCIALS */}
              <div
                className="
                  flex
                  flex-col

                  gap-4

                  pt-2

                  lg:flex-row
                  lg:items-center
                  lg:gap-6
                "
              >
                <a
                  href="https://t.me/st_svoya_territoriya"
                  target="_blank"
                  className="
                    flex
                    items-center
                    gap-3

                    text-[14px]

                    text-[#908E8E]

                    transition-colors
                    duration-300

                    hover:text-[#E5C27A]
                  "
                >
                  <div
                    className="
                      flex
                      h-[34px]
                      w-[34px]
                      items-center
                      justify-center

                      rounded-[4px]

                      bg-[#E5C27A]

                      text-[#1C1C21]
                    "
                  >
                    ✈
                  </div>

                  @st_svoya_territoriya
                </a>

                <a
                  href="https://vk.ru/club236458259"
                  target="_blank"
                  className="
                    flex
                    items-center
                    gap-3

                    text-[14px]

                    text-[#908E8E]

                    transition-colors
                    duration-300

                    hover:text-[#E5C27A]
                  "
                >
                  <div
                    className="
                      flex
                      h-[34px]
                      w-[34px]
                      items-center
                      justify-center

                      rounded-[4px]

                      bg-[#E5C27A]

                      text-[13px]
                      font-bold

                      text-[#1C1C21]
                    "
                  >
                    VK
                  </div>

                  vk.ru/club236458259
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            border-t
            border-[#908E8E]/20

            py-6
            text-center
          "
        >
          <p
            className="
              text-[14px]

              text-[#5F5F63]
            "
          >
            Москва | Агентство недвижимости
          </p>
        </div>
      </div>
    </footer>
  );
}