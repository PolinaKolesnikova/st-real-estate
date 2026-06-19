import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[110px] pb-16 md:pt-12 md:pb-24">
      <Container>
        <div
          className="
            grid
            items-center

            md:grid-cols-[460px_1fr]
          "
        >
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <p
              className="
                mb-6

                text-[10px]
                font-medium
                uppercase
                tracking-[0.28em]

                text-[#908E8E]

                md:mb-10
                md:text-[11px]
                md:tracking-[0.32em]
              "
            >
              Недвижимость Москвы и Подмосковья
            </p>

            <h1
              className="
                mb-1

                text-[110px]
                font-semibold
                leading-[0.82]

                text-[#E5C27A]

                md:mb-2
                md:text-[170px]
              "
            >
              СТ
            </h1>

            <h2
              className="
                mb-6

                w-full

                text-[38px]
                font-semibold
                uppercase
                leading-[0.95]

                text-[#EEEBE8]

                md:mb-8
                md:text-[48px]
              "
            >
              Недвижимость
            </h2>

            <p
              className="
                mb-10

                w-full

                text-[16px]
                leading-[1.8]

                text-[#908E8E]

                md:mb-12
                md:max-w-[430px]
                md:text-[17px]
                md:leading-[1.55]
              "
            >
              Закрываем сделки любой сложности —
              от премиум-жилья до коммерческих
              активов с высокой доходностью
            </p>

            <div
              className="
                flex
                flex-col

                gap-3

                md:flex-row
                md:items-center
                md:gap-5
              "
            >
              <Link href="/catalog">
                <Button>
                  Смотреть объекты
                </Button>
              </Link>

              <Link
                href="/contacts"
                className="
                  flex
                  items-center
                  justify-center

                  h-[56px]
                  w-full

                  rounded-[2px]

                  border
                  border-[#5F5F63]

                  px-8

                  text-[12px]
                  font-medium
                  uppercase
                  tracking-[0.08em]

                  text-[#EEEBE8]

                  transition-all
                  duration-300

                  hover:border-[#E5C27A]
                  hover:text-[#E5C27A]

                  md:h-[58px]
                  md:w-auto
                  md:px-12
                  md:text-[13px]
                "
              >
                Получить консультацию
              </Link>
            </div>
          </div>

          {/* DESKTOP IMAGE ONLY */}
          <div
            className="
              hidden

              md:flex
              md:justify-end
              md:pl-12
            "
          >
            <div className="overflow-hidden rounded-[16px]">
              <Image
                src="/images/hero-image.jpg"
                alt="Luxury Real Estate"
                width={820}
                height={540}
                priority
                className="
                  h-[540px]
                  w-[820px]
                  object-cover
                "
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}