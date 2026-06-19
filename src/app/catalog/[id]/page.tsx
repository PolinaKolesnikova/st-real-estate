import { ApplicationForm } from "@/components/ui/application-form";

import Link from "next/link";

import {
  Bath,
  Flame,
  Car,
  Building2,
  Home,
  Check,
} from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import PropertyGallery from "@/components/sections/catalog/property-gallery";

import { getProperties } from "@/lib/get-properties";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PropertyPage({
  params,
}: Props) {
  const { id } = await params;

  const properties = await getProperties();

  const property = properties.find(
    (item: any) => item.id === id
  );

  if (!property) {
    return (
      <main className="min-h-screen bg-[#1C1C21] pt-[72px]">
        <Header />

        <div className="py-[140px] text-center">
          <h1
            className="
              mb-4
              text-[42px]
              font-semibold
              text-[#EEEBE8]
            "
          >
            Объект не найден
          </h1>

          <p className="text-[#908E8E]">
            Возможно объект был удален
          </p>
        </div>

        <Footer />
      </main>
    );
  }

  const featureIcons: Record<
    string,
    any
  > = {
    "Подходит под ипотеку":
      Building2,

    Отопление: Flame,

    Водоснабжение: Bath,

    Газ: Flame,

    Парковка: Car,

    Балкон: Home,

    Лифт: Building2,
  };

  return (
    <main className="min-h-screen bg-[#1C1C21] pt-[72px]">
      <Header />

      <section className="pb-[120px] pt-[30px]">
        <div className="mx-auto max-w-[1180px] px-4">
          {/* BACK */}
          <div className="mb-8">
            <Link
              href="/catalog"
              className="
                inline-flex
                items-center
                gap-3

                text-[13px]
                uppercase
                tracking-[0.12em]

                text-[#7B7B81]

                transition-all
                duration-300

                hover:text-[#E5C27A]
              "
            >
              ← Вернуться в каталог
            </Link>
          </div>

          {/* GALLERY */}
          <PropertyGallery
            images={property.images}
            title={property.title}
          />

          {/* CONTENT */}
          <div
            className="
              grid
              gap-8

              lg:grid-cols-[1fr_480px]
              lg:gap-6
              "
            >
            {/* LEFT */}
            <div>
              {/* TYPE */}
              <p
                className="
                  mb-5

                  text-[12px]
                  uppercase
                  tracking-[0.22em]

                  text-[#C6A56A]
                "
              >
                {property.type}
              </p>

              {/* TITLE */}
              <h1
                className="
                  mb-6

                  max-w-[820px]

                  text-[34px]

                  sm:text-[42px]

                  lg:text-[58px]
                  font-semibold
                  leading-[1.05]

                  text-[#F5F3F1]
                "
              >
                {property.title}
              </h1>

              {/* LOCATION */}
              <div className="mb-12">
                <div
                  className="
                    flex
                    flex-col

                    gap-2

                    text-[15px]

                    sm:flex-row
                    sm:items-center

                    lg:text-[17px]

                    text-[#E7E4E1]
                  "
                >
                  <span>
                    {property.location}
                  </span>

                  <span className="text-[#4B4B52]">
                    —
                  </span>

                  <span className="text-[#8A8A90]">
                    {property.address}
                  </span>
                </div>
              </div>

              {/* PRICE */}
              <div className="mb-16">
                <p
                  className="
                    text-[34px]

                    sm:text-[42px]

                    lg:text-[54px]
                    font-semibold
                    tracking-[-0.03em]

                    text-[#E5C27A]
                  "
                >
                  {property.price.toLocaleString(
                    "ru-RU"
                  )} ₽
                </p>
              </div>

              {/* STATS */}
              <div
                className="
                mb-20

                grid
                grid-cols-2

                gap-[1px]

                lg:grid-cols-4
                "
                >
                {[
                  {
                    label: "Площадь",
                    value: property.area,
                  },

                  {
                    label: "Комнат",
                    value: property.rooms,
                  },

                  {
                    label: "Этаж",
                    value:
                      property.floor || "—",
                  },

                  {
                    label: "Год",
                    value:
                      property.builtYear ||
                      "—",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="
                      border
                      border-[#2A2A31]

                      bg-[#161619]

                      px-5
                      py-6

                      lg:px-8
                      lg:py-9
                    "
                  >
                    <p
                      className="
                        mb-3

                        text-[28px]
                        font-semibold

                        text-[#F5F3F1]
                      "
                    >
                      {item.value}
                    </p>

                    <p
                      className="
                        text-[11px]
                        uppercase
                        tracking-[0.16em]

                        text-[#7B7B81]
                      "
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* DESCRIPTION */}
              <div className="mb-20">
                <div className="mb-10">
                  <h2
                    className="
                      text-[28px]

                      lg:text-[40px]
                      font-semibold

                      text-[#F5F3F1]
                    "
                  >
                    Описание объекта
                  </h2>
                </div>

                <div
                  className="
                    max-w-[820px]

                    space-y-6

                    text-[18px]
                    leading-[1.95]

                    text-[#97979C]
                  "
                >
                  {property.description
                    ?.replace(/<br>/g, "\n")
                    ?.replace(
                      /<\/?[^>]+(>|$)/g,
                      ""
                    )
                    ?.split("\n")
                    ?.filter(
                      (
                        paragraph: string
                      ) =>
                        paragraph.trim()
                          .length > 0
                    )
                    ?.map(
                      (
                        paragraph: string,
                        index: number
                      ) => {
                        const text =
                          paragraph.trim();

                        const isTitle =
                          text.includes(
                            "Преимущества"
                          ) ||
                          text.includes(
                            "Коммуникации"
                          ) ||
                          text.includes(
                            "Описание объекта"
                          ) ||
                          text.includes(
                            "Почему стоит"
                          ) ||
                          text.includes(
                            "Основные характеристики"
                          ) ||
                          text.includes(
                            "Транспортная доступность"
                          );

                        const isFinal =
                          text.includes(
                            "Свяжитесь с нами"
                          ) ||
                          text.includes(
                            "Позвоните нам"
                          );

                        return (
                          <div
                            key={index}
                          >
                            {isTitle ? (
                              <h3
                                className="
                                  mt-14
                                  mb-5

                                  text-[28px]
                                  font-medium

                                  text-[#F5F3F1]
                                "
                              >
                                {text}
                              </h3>
                            ) : isFinal ? (
                              <div
                                className="
                                  mt-14

                                  border-l
                                  border-[#E5C27A]

                                  pl-6
                                "
                              >
                                <p
                                  className="
                                    text-[24px]
                                    font-medium
                                    leading-[1.7]

                                    text-[#E5C27A]
                                  "
                                >
                                  {text}
                                </p>
                              </div>
                            ) : (
                              <p>{text}</p>
                            )}
                          </div>
                        );
                      }
                    )}
                </div>
              </div>

              {/* FEATURES */}
              <div>
                <div className="mb-10">
                  <h2
                    className="
                      text-[40px]
                      font-semibold

                      text-[#F5F3F1]
                    "
                  >
                    Коммуникации
                  </h2>
                </div>

                <div
                  className="
                    grid
                    grid-cols-1

                    gap-4

                    md:grid-cols-2
                    md:gap-5
                  "
                  >
                  {property.features?.map(
                    (
                      feature: string,
                      index: number
                    ) => {
                      const Icon =
                        featureIcons[
                        feature
                        ] || Check;

                      return (
                        <div
                          key={index}
                          className="
                            flex
                            items-center
                            gap-5

                            border
                            border-[#2A2A31]

                            bg-[#161619]

                            px-7
                            py-6

                            transition-all
                            duration-300

                            hover:border-[#3A3A42]
                          "
                        >
                          <div
                            className="
                              flex
                              h-[46px]
                              w-[46px]
                              items-center
                              justify-center

                              rounded-full

                              border
                              border-[#2E2E35]

                              bg-[#1C1C21]
                            "
                          >
                            <Icon
                              size={20}
                              className="text-[#C6A56A]"
                            />
                          </div>

                          <p
                            className="
                              text-[16px]
                              font-medium

                              text-[#ECE9E6]
                            "
                          >
                            {feature}
                          </p>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div
              className="
              h-fit

              mt-10

              lg:mt-0
              "
              >
              <ApplicationForm
                compact
                title="Запросить просмотр"
                subtitle="Наш эксперт свяжется с вами в течение 15 минут"
                buttonText="Отправить заявку"
              />

              {/* AGENT */}
              <div
                className="
                  border
                  border-t-0
                  border-[#3A3A42]

                  bg-[#161619]

                  p-9
                "
              >
                <p
                  className="
                    mb-2

                    text-[11px]
                    uppercase
                    tracking-[0.16em]

                    text-[#7B7B81]
                  "
                >
                  Агент
                </p>

                <p
                  className="
                    mb-3

                    text-[26px]
                    font-medium

                    text-[#F5F3F1]
                  "
                >
                  {property.agent?.name}
                </p>

                <p
                  className="
                    mb-6

                    text-[16px]

                    text-[#C6A56A]
                  "
                >
                  {property.agent?.phone}
                </p>

                {property.agent
                  ?.description && (
                    <p
                      className="
                      text-[15px]
                      leading-[1.9]

                      text-[#8E8E93]
                    "
                    >
                      {
                        property.agent
                          .description
                      }
                    </p>
                  )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}