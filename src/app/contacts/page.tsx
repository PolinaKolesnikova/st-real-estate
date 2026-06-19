import {
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { ApplicationForm } from "@/components/ui/application-form";

export default function ContactsPage() {
  return (
    <main className="min-h-screen bg-[#1C1C21] pt-[72px]">
      <Header />

      <section
      className="
        border-t
        border-[#2A2A31]

        py-[60px]

        md:py-[80px]
        lg:py-[110px]
      "
      >
        <div className="mx-auto max-w-[1180px] px-4">
          {/* TITLE */}
          <div className="mb-[50px] md:mb-[70px] lg:mb-[90px] text-center">
            <p
              className="
                mb-5

                text-[11px]
                uppercase
                tracking-[0.24em]

                text-[#C6A56A]
              "
            >
              Контакты
            </p>

            <h1
              className="
                mb-5

                text-[34px]
                md:text-[48px]
                lg:text-[62px]
                font-semibold
                leading-[1.05]

                text-[#F5F3F1]
              "
            >
              Свяжитесь с нами
            </h1>

            <p
              className="
                text-[16px]

                text-[#8B8B90]
              "
            >
              Мы готовы ответить на ваши
              вопросы и подобрать лучшее
              решение
            </p>
          </div>

          {/* CONTENT */}
          <div className="grid gap-12 lg:grid-cols-[520px_1fr] lg:gap-[120px]">
            {/* FORM */}
            <ApplicationForm />

            {/* RIGHT SIDE */}
            <div className="pt-3">
              <div className="space-y-12">
                {/* ADDRESS */}
                <div className="flex gap-6">
                  <div
                    className="
                      flex
                      h-[54px]
                      w-[54px]

                      items-center
                      justify-center

                      border
                      border-[#C6A56A]

                      text-[#C6A56A]
                    "
                  >
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p
                      className="
                        mb-3

                        text-[12px]
                        uppercase
                        tracking-[0.18em]

                        text-[#6F6F74]
                      "
                    >
                      Адрес
                    </p>

                    <p
                      className="
                        max-w-full md:max-w-[420px]

                        text-[18px]
                        leading-[1.8]

                        text-[#F5F3F1]
                      "
                    >
                      Московская область,
                      г.о. Лосино-Петровский,
                      пгт. Свердловский,
                      ул. Заречная 3,
                      оф. 211
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex gap-4 md:gap-6">
                  <div
                    className="
                      flex
                      h-[54px]
                      w-[54px]

                      items-center
                      justify-center

                      border
                      border-[#C6A56A]

                      text-[#C6A56A]
                    "
                  >
                    <Phone size={20} />
                  </div>

                  <div>
                    <p
                      className="
                        mb-3

                        text-[12px]
                        uppercase
                        tracking-[0.18em]

                        text-[#6F6F74]
                      "
                    >
                      Телефон
                    </p>

                    <div className="space-y-2">
                      <p
                        className="
                          text-[16px]
                          md:text-[18px]

                          text-[#F5F3F1]
                        "
                      >
                        +7 (495) 200-85-85
                      </p>

                      <p
                        className="
                          text-[18px]

                          text-[#F5F3F1]
                        "
                      >
                        +7 (926) 174-74-37
                      </p>
                    </div>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex gap-6">
                  <div
                    className="
                      flex
                     h-[48px]
                     w-[48px]

                     md:h-[54px]
                     md:w-[54px]

                      items-center
                      justify-center

                      border
                      border-[#C6A56A]

                      text-[#C6A56A]
                    "
                  >
                    <Mail size={20} />
                  </div>

                  <div>
                    <p
                      className="
                        mb-3

                        text-[12px]
                        uppercase
                        tracking-[0.18em]

                        text-[#6F6F74]
                      "
                    >
                      Email
                    </p>

                    <p
                      className="
                        text-[18px]

                        text-[#F5F3F1]
                      "
                    >
                      info@stnedv.ru
                    </p>
                  </div>
                </div>

                {/* TIME */}
                <div className="flex gap-6">
                  <div
                    className="
                      flex
                      h-[54px]
                      w-[54px]

                      items-center
                      justify-center

                      border
                      border-[#C6A56A]

                      text-[#C6A56A]
                    "
                  >
                    <Clock3 size={20} />
                  </div>

                  <div>
                    <p
                      className="
                        mb-3

                        text-[12px]
                        uppercase
                        tracking-[0.18em]

                        text-[#6F6F74]
                      "
                    >
                      Время работы
                    </p>

                    <div className="space-y-2">
                      <p
                        className="
                          text-[18px]
                          leading-[1.7]

                          text-[#F5F3F1]
                        "
                      >
                        Пн – Пт:
                        <br />
                        10:00 – 19:00
                      </p>

                      <p
                        className="
                          text-[18px]
                          leading-[1.7]

                          text-[#F5F3F1]
                        "
                      >
                        Сб – Вс:
                        <br />
                        10:00 – 15:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}