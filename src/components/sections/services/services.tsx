"use client";

import { motion } from "framer-motion";

import {
  ShieldCheck,
  BadgeCheck,
  Handshake,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,

    title: "Безопасность сделок",

    description:
      "Проверяем не только документы, но и сценарии развития сделки — чтобы исключить риски до их появления",
  },

  {
    icon: BadgeCheck,

    title: "Экспертная команда",

    description:
      "Работаем с частными и корпоративными клиентами, закрывая сделки любой сложности",
  },

  {
    icon: Handshake,

    title: "Персональный подход",

    description:
      "Выстраиваем стратегию под задачу клиента, а не под рынок",
  },
];

const container = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.18,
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

export function Services() {
  return (
    <section
      className="
        py-[80px]

        md:py-[120px]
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

            md:mb-[90px]
          "
        >
          <p
            className="
              mb-4

              text-[10px]
              font-medium
              uppercase
              tracking-[0.28em]

              text-[#E5C27A]

              md:mb-5
              md:text-[12px]
              md:tracking-[0.32em]
            "
          >
            Почему мы
          </p>

          <h2
            className="
              mb-5

              text-[32px]
              font-semibold
              leading-[1.15]

              text-[#EEEBE8]

              sm:text-[40px]

              md:text-[54px]
              md:leading-[1.12]
            "
          >
            Доверие,
            <br className="md:hidden" />
            построенное на результатах
          </h2>

          <p
            className="
              mx-auto

              max-w-full

              text-[15px]
              leading-[1.8]

              text-[#908E8E]

              md:max-w-[460px]
              md:text-[17px]
            "
          >
            Более 10 лет мы подбираем лучшие
            решения на рынке недвижимости,
            объединяя стратегию, опыт
            и глубокую экспертизу
          </p>
        </motion.div>

        {/* ITEMS */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            flex
            flex-col

            gap-5

            md:flex-row
            md:justify-between
            md:gap-0
          "
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="
                  group

                  flex
                  w-full
                  flex-col

                  border
                  border-[#2A2A31]

                  bg-[#161619]

                  p-7

                  transition-all
                  duration-700

                  md:w-[340px]
                  md:p-10

                  md:hover:-translate-y-[6px]
                  md:hover:border-[#C6A56A]/50
                  md:hover:shadow-[0_20px_60px_rgba(0,0,0,0.28)]
                "
              >
                {/* ICON */}
                <div
                  className="
                    mb-6

                    flex
                    h-[64px]
                    w-[64px]
                    items-center
                    justify-center

                    rounded-[8px]

                    border
                    border-[#C6A56A]/30

                    bg-[#1C1C21]

                    transition-all
                    duration-500

                    md:mb-8
                    md:h-[74px]
                    md:w-[74px]

                    group-hover:border-[#C6A56A]
                  "
                >
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="text-[#C6A56A]"
                  />
                </div>

                {/* TITLE */}
                <h3
                  className="
                    mb-4

                    text-[22px]
                    font-semibold
                    leading-[1.4]

                    text-[#F5F3F1]

                    md:mb-5
                    md:text-[24px]
                  "
                >
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    text-[15px]
                    leading-[1.8]

                    text-[#8B8B90]

                    md:text-[16px]
                    md:leading-[1.9]
                  "
                >
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}