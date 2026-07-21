"use client";

import { useState } from "react";

import Image from "next/image";

import {
  BriefcaseBusiness,
  Trophy,
  X,
} from "lucide-react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const team = [
  {
    id: 1,

    name: "Коцур Дарья",

    role: "Руководитель компании",

    image: "/images/team/daria.jpg",

    experience: "8 лет",

    deals: "300+ сделок",

    description:
      "Основатель и руководитель компании «СТ Недвижимость». Более 8 лет сопровождает сделки на рынке жилой, коммерческой и инвестиционной недвижимости. Специализируется на сложных переговорах, премиальных объектах и выстраивании стратегий покупки для частных и корпоративных клиентов.",
  },

  {
    id: 2,

    name: "Белова Наталья",

    role: "Ведущий эксперт недвижимости",

    image: "/images/team/natalia.jpg",

    experience: "4+ лет",

    deals: "100+ сделок",

    description:
      "Опыт работы более 4-х лет, более 100 закрытых сделок вторичной и загородной недвижимости. Профессиональный подход к сделке любой сложности.",
  },

  {
    id: 3,

    name: "Николаенко Анна",

    role: "Ведущий эксперт недвижимости",

    image: "/images/team/anna.jpg",

    experience: "7+ лет",

    deals: "250+ сделок",

    description:
      "Специалист с более чем 7-летним опытом работы в сфере недвижимости. Более 250 успешно проведённых сделок на вторичном и загородном рынке. Работа с покупателями и продавцами, подбор недвижимости по вашим параметрам и бюджету, а так же продажа на выгодных условиях и в кратчайшие сроки.",
  },

  {
    id: 4,

    name: "Абдукадирова Екатерина",

    role: "Специалист по недвижимости",

    image: "/images/team/ekaterina.jpg",

    experience: "2 лет",

    deals: "50 сделок",

    description:
      "Специалист по недвижимости с опытом работы более 2-х лет и успешно закрытых сделок более 50-ти, работает со всеми сегментами рынка. С позитивом подходит к сложным задачам по продаже и покупке недвижимости",
  },

  {
    id: 5,

    name: "Сирожудинова Анна",

    role: "Специалист по недвижимости",

    image: "/images/team/anna2.jpg",

    experience: "2 лет",

    deals: "50+ сделок",

    description:
      "Специалист по недвижимости, с опытом более 2-х лет, успешно закрыто более 50-ти сделок. Уверенно подходит к нестандартным решениям в сфере недвижимости.",
  },

  {
    id: 6,

    name: "Алпарова Марина",

    role: "Юрист",

    image: "/images/team/marina.jpg",

    experience: "15 лет",

    deals: "900+ проверок",

    description:
      "Юрист с многолетним опытом сопровождения сделок с недвижимостью. Специализируется на юридической проверке объектов, минимизации рисков и защите интересов клиентов на всех этапах сделки.",
  },
  {
    id: 7,

    name: "Химич Ольга",

    role: "Специалист по недвижимости",

    image: "/images/team/olga.jpg",

    experience: "7 лет",

    deals: "70+ сделок",

    description:
      "Помогает подобрать недвижимость, которая соответствует вашим задачам и возможностям. Консультирует на каждом этапе сделки, сопровождает оформление документов и делает процесс покупки или продажи максимально комфортным, безопасным и понятным.",
  },
  {
    id: 8,

    name: "Никитин Михаил",

    role: "Эксперт по недвижимости",

    image: "/images/team/mihail.jpg",

    experience: "Более 7 лет",

    deals: "250+ сделок",

    description:
      "Опыт работы более 7 лет. Провел более 250 успешных сделок на вторичном и загородном рынке, а также с новостройками и коммерческой недвижимостью. Помогает покупателям подобрать объект по заданным параметрам и бюджету, а продавцам — реализовать недвижимость на выгодных условиях и в кратчайшие сроки.",
  },
];

const reviews = [
  {
    name: "Александр Я.",

    text:
      "Хочу выразить искреннюю благодарность агентству «СТ Недвижимость», а также отдельно отметить профессионализм риэлтора Дарьи, юриста Марины и кредитного брокера Людмилы. Команда оперативно решила все вопросы и довела сделку до успешного результата.",

    date: "11 апреля",

    rating: "5.0",
  },

  {
    name: "Олег Никулаишин",

    text:
      "Огромное спасибо Беловой Наталье. Уже с уверенностью могу сказать, что этот человек стал для нас семейным агентом по недвижимости. Восторгаюсь профессионализмом, отзывчивостью и ответственностью.",

    date: "30 октября",

    rating: "5.0",
  },

  {
    name: "Мария В.",

    text:
      "Спасибо компании СТ Недвижимость за поддержку и максимально спокойное проведение сделки. Общение со специалистами было очень комфортным, всё организовано на высоком уровне.",

    date: "27 октября",

    rating: "5.0",
  },
];

export default function AboutPage() {
  const [activeMember, setActiveMember] =
    useState<(typeof team)[0] | null>(
      null
    );

  return (
    <main className="min-h-screen bg-[#1C1C21] pt-[72px]">
      <Header />

      {/* HERO */}
      <section className="relative h-[280px] overflow-hidden md:h-[430px]">
        <Image
          src="/images/about/about-hero.jpg"
          alt="О компании"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-[1180px] px-4">
            <div className="max-w-[620px]">
              <p
                className="
                  mb-5
                  text-[11px]
                  uppercase
                  tracking-[0.24em]
                  text-[#C6A56A]
                "
              >
                О компании
              </p>

              <h1
                className="
                  text-[32px]

                  md:text-[52px]
                  font-semibold
                  leading-[1.08]
                  text-white
                "
              >
                Экспертность,
                <br />
                проверенная временем
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-[110px]">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 lg:grid-cols-[1fr_320px] lg:gap-20">
          {/* LEFT */}
          <div>
            <p
              className="
                mb-6
                text-[11px]
                uppercase
                tracking-[0.24em]
                text-[#C6A56A]
              "
            >
              Наша история
            </p>

            <h2
              className="
                mb-8
                max-w-[720px]
                text-[30px]
                md:text-[48px]
                font-semibold
                leading-[1.14]
                text-[#F5F3F1]
              "
            >
              Мы не продаём метры
              <br />
              Мы управляем решениями
            </h2>

            <div
              className="
                max-w-[700px]
                text-[16px]
                leading-[1.9]
                text-[#8B8B90]
              "
            >
              «СТ Недвижимость» —
              команда экспертов,
              работающая с частными и
              инвестиционными сделками.
              Мы делаем процесс
              предсказуемым,
              контролируемым и
              финансово оправданным.
              Каждая задача —
              это отдельная стратегия,
              а не типовое решение.
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2">
            {[
              {
                value: "2400+",
                label: "сделок",
              },

              {
                value: "₽ 50 млрд",
                label: "объем",
              },

              {
                value: "5",
                label: "лет опыта",
              },

              {
                value: "98%",
                label: "рекомендуют",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="
                  flex
                  aspect-square
                  flex-col
                  items-center
                  justify-center

                  border
                  border-[#2A2A31]

                  bg-[#161619]
                "
              >
                <p
                  className="
                    mb-3
                    text-[22px]
                    md:text-[28px]
                    font-semibold
                    text-[#E5C27A]
                  "
                >
                  {item.value}
                </p>

                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.18em]
                    text-[#7B7B81]
                  "
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="pb-[140px]">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="mb-16 text-center">
            <p
              className="
                mb-5
                text-[11px]
                uppercase
                tracking-[0.24em]
                text-[#C6A56A]
              "
            >
              Команда
            </p>

            <h2
              className="
                text-[30px]
                md:text-[48px]
                font-semibold
                leading-[1.14]
                text-[#F5F3F1]
              "
            >
              Эксперты,
              которые отвечают
              за результат
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-10 xl:gap-y-14">
            {team.map((member) => (
              <button
                key={member.id}
                onClick={() =>
                  setActiveMember(member)
                }
                className="group text-left"
              >
                <div
                  className="
                    relative
                    mb-5

                    border
                    border-[#2A2A31]

                    bg-[#202026]

                    p-[10px]

                    transition-all
                    duration-500

                    group-hover:border-[#C6A56A]
                  "
                >
                  <div
                    className="
                      overflow-hidden
                      bg-[#202026]
                    "
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={500}
                      height={700}
                      className="
                        h-[320px]
                        md:h-[420px]
                        w-full

                        object-contain
                        object-center

                        bg-[#202026]

                        transition-all
                        duration-700

                        group-hover:scale-[1.02]
                      "
                    />
                  </div>
                </div>

                <h3
                  className="
                    mb-2
                    text-[18px]
                    font-medium
                    text-[#F5F3F1]
                  "
                >
                  {member.name}
                </h3>

                <p
                  className="
                    text-[14px]
                    text-[#8A8A90]
                  "
                >
                  {member.role}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="pb-[140px]">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="mb-16 text-center">
            <p
              className="
                mb-5

                text-[11px]
                uppercase
                tracking-[0.24em]

                text-[#C6A56A]
              "
            >
              Отзывы клиентов
            </p>

            <h2
              className="
                mx-auto
                max-w-[760px]

                text-[30px]
                md:text-[48px]

                font-semibold

                text-[#F5F3F1]
              "
            >
              Нам доверяют сделки,
              которые меняют жизнь
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {reviews.map(
              (review, index) => (
                <div
                  key={index}
                  className="
                    group

                    flex
                    flex-col
                    justify-between

                    border
                    border-[#2A2A31]

                    bg-[#161619]

                    p-6
                    md:p-8

                    transition-all
                    duration-500

                    hover:border-[#C6A56A]
                  "
                >
                  <div>
                    <div className="mb-8 flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map(
                        (star) => (
                          <div
                            key={star}
                            className="
                              h-[10px]
                              w-[10px]

                              rounded-full

                              bg-[#C6A56A]
                            "
                          />
                        )
                      )}
                    </div>

                    <p
                      className="
                        mb-10

                        text-[16px]
                        leading-[1.95]

                        text-[#A0A0A6]
                      "
                    >
                      “{review.text}”
                    </p>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      justify-between

                      border-t
                      border-[#2A2A31]

                      pt-6
                    "
                  >
                    <div>
                      <p
                        className="
                          mb-1

                          text-[17px]
                          font-medium

                          text-[#F5F3F1]
                        "
                      >
                        {review.name}
                      </p>

                      <p
                        className="
                          text-[13px]

                          text-[#727278]
                        "
                      >
                        Яндекс Карты •{" "}
                        {review.date}
                      </p>
                    </div>

                    <div
                      className="
                        flex
                        h-[54px]
                        w-[54px]
                        items-center
                        justify-center

                        rounded-full

                        border
                        border-[#3A3A42]

                        text-[15px]
                        font-semibold

                        text-[#E5C27A]
                      "
                    >
                      {review.rating}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="mt-14 text-center">
            <a
              href="https://yandex.ru/maps/org/st_nedvizhimost/196962609657/reviews/?ll=38.150309%2C55.899977&z=16"
              target="_blank"
              className="
                inline-flex
                items-center
                justify-center

                border
                border-[#C6A56A]

                px-6
                py-4

                md:px-10
                md:py-5

                text-[12px]
                font-medium
                uppercase
                tracking-[0.18em]

                text-[#E5C27A]

                transition-all
                duration-300

                hover:bg-[#C6A56A]
                hover:text-[#1C1C21]
              "
            >
              Смотреть все отзывы
            </a>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {activeMember && (
        <div
          onClick={() =>
            setActiveMember(null)
          }
          className="
            fixed
            inset-0
            z-[999]

            flex
            items-center
            justify-center

            bg-black/70
            backdrop-blur-sm

            px-4
          "
        >
          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            className="
            relative

            flex
            flex-col

            w-full
            max-w-[900px]

            max-h-[90vh]
            overflow-y-auto

            border
            border-[#2A2A31]

            bg-[#1A1A1F]

            shadow-2xl

            lg:grid
            lg:grid-cols-[340px_1fr]
          "
          >
            <div className="bg-[#202026] p-[10px] lg:min-h-full">
              <div className="h-full overflow-hidden bg-[#202026]">
                <Image
                  src={activeMember.image}
                  alt={activeMember.name}
                  width={500}
                  height={700}
                  className="
                    h-full
                    w-full

                    object-contain
                    object-center

                    bg-[#202026]
                  "
                />
              </div>
            </div>

            <div
              className="
              w-full

              p-6

              lg:w-[520px]
              lg:p-10
            "
            >
              <button
                onClick={() =>
                  setActiveMember(null)
                }
                className="
                  absolute
                  right-5
                  top-5

                  flex
                  h-[38px]
                  w-[38px]
                  items-center
                  justify-center

                  border
                  border-[#34343B]

                  text-[#8A8A90]

                  transition-all
                  duration-300

                  hover:border-[#C6A56A]
                  hover:text-[#C6A56A]
                "
              >
                <X size={16} />
              </button>

              <div
                className="
                  mb-6

                  inline-flex

                  border
                  border-[#C6A56A]

                  px-4
                  py-2

                  text-[10px]
                  uppercase
                  tracking-[0.18em]

                  text-[#E5C27A]
                "
              >
                {activeMember.role}
              </div>

              <h3
                className="
                  mb-4
                  text-[28px]
                  lg:text-[42px]
                  font-semibold
                  leading-[1.1]

                  text-[#F5F3F1]
                "
              >
                {activeMember.name}
              </h3>

              <p
                className="
                  mb-10

                  text-[16px]
                  leading-[1.9]

                  text-[#8B8B90]
                "
              >
                {activeMember.description}
              </p>

              <div className="mb-10 flex flex-col gap-5 md:flex-row md:gap-10">
                <div className="flex items-center gap-3">
                  <BriefcaseBusiness
                    size={18}
                    className="text-[#C6A56A]"
                  />

                  <span className="text-[#ECECEC]">
                    {
                      activeMember.experience
                    }
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Trophy
                    size={18}
                    className="text-[#C6A56A]"
                  />

                  <span className="text-[#ECECEC]">
                    {activeMember.deals}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}