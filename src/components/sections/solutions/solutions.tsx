"use client";

import { motion } from "framer-motion";

import {
  Building2,
  Building,
  House,
  BarChart3,
  ShieldCheck,
  Calculator,
} from "lucide-react";

const solutions = [
  {
    icon: Building2,

    title: "Покупка недвижимости",

    description:
      "Подбираем объекты с потенциалом роста и обеспечиваем полную защиту сделки",
  },

  {
    icon: Building,

    title: "Аренда недвижимости",

    description:
      "Формируем инвестиционные стратегии и собираем портфель под цели клиента",
  },

  {
    icon: House,

    title: "Загородная недвижимость",

    description:
      "Подбираем активы под бизнес-задачи: доходность, масштаб, локация",
  },

  {
    icon: BarChart3,

    title: "Продажа объектов",

    description:
      "Формируем стратегию продажи и реализуем объект по максимальной рыночной цене",
  },

  {
    icon: ShieldCheck,

    title: "Юридическое сопровождение",

    description:
      "Контролируем каждый этап сделки, исключая правовые риски",
  },

  {
    icon: Calculator,

    title: "Оценка недвижимости",

    description:
      "Определяем объективную рыночную стоимость на основе анализа и данных",
  },
];

const container = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
    },
  },
};

export function Solutions() {
  return (
    <section
      className="
        pb-[90px]

        md:pb-[120px]
      "
    >
      <div className="mx-auto max-w-[1180px] px-4">
        {/* TOP */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-12
            text-center

            md:mb-[70px]
          "
        >
          <p
            className="
              mb-4

              text-[10px]
              uppercase
              tracking-[0.28em]

              text-[#E5C27A]

              md:text-[12px]
              md:tracking-[0.32em]
            "
          >
            Наши услуги
          </p>

          <h2
            className="
              mb-5

              text-[38px]
              font-semibold
              leading-[1.08]

              text-[#EEEBE8]

              sm:text-[46px]

              md:text-[52px]
              md:leading-[1.12]
            "
          >
            Комплексные решения
            <br />
            в недвижимости
          </h2>

          <p
            className="
              mx-auto
              max-w-[340px]

              text-[15px]
              leading-[1.8]

              text-[#908E8E]

              md:max-w-[700px]
              md:text-[17px]
            "
          >
            От подбора объекта до юридического
            сопровождения — полный цикл услуг
            для частных и инвестиционных сделок
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            grid
            grid-cols-1
            gap-[1px]

            bg-[#2A2A31]

            md:grid-cols-3
          "
        >
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <motion.div
                key={solution.title}
                variants={itemVariants}
                className="
                  group
                  relative

                  overflow-hidden

                  bg-[#161619]

                  p-7

                  transition-all
                  duration-700

                  md:p-9
                  md:hover:-translate-y-[4px]
                  md:hover:bg-[#1B1B20]
                "
              >
                {/* GLOW */}
                <div
                  className="
                    absolute
                    inset-0

                    opacity-0

                    transition-all
                    duration-700

                    group-hover:opacity-100
                  "
                >
                  <div
                    className="
                      absolute
                      inset-0

                      bg-[radial-gradient(circle_at_top,rgba(198,165,106,0.08),transparent_65%)]
                    "
                  />
                </div>

                {/* TOP */}
                <div
                  className="
                    relative
                    z-10

                    mb-6
                    flex
                    items-start
                    gap-4

                    md:mb-8
                    md:gap-5
                  "
                >
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[52px]
                      w-[52px]
                      shrink-0
                      items-center
                      justify-center

                      border
                      border-[#C6A56A]/30

                      bg-[#1C1C21]

                      transition-all
                      duration-500

                      md:h-[58px]
                      md:w-[58px]

                      group-hover:border-[#C6A56A]
                    "
                  >
                    <Icon
                      size={24}
                      strokeWidth={1.5}
                      className="text-[#C6A56A] md:h-[28px] md:w-[28px]"
                    />
                  </div>

                  {/* TITLE */}
                  <h3
                    className="
                      max-w-[220px]

                      text-[20px]
                      font-semibold
                      leading-[1.35]

                      text-[#F5F3F1]

                      md:text-[22px]
                      md:leading-[1.4]
                    "
                  >
                    {solution.title}
                  </h3>
                </div>

                {/* DESCRIPTION */}
                <p
                  className="
                    relative
                    z-10

                    max-w-full

                    text-[15px]
                    leading-[1.8]

                    text-[#8B8B90]

                    md:max-w-[320px]
                    md:text-[16px]
                    md:leading-[1.9]
                  "
                >
                  {solution.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}