"use client";

import { motion } from "framer-motion";

import { ApplicationForm } from "@/components/ui/application-form";

export function ContactForm() {
  return (
    <section
      className="
        relative

        bg-[#1C1C21]

        pt-[30px]
        pb-[90px]

        md:pt-[50px]
        md:pb-[140px]
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
    absolute
    left-1/2
    top-1/2

    hidden

    h-[700px]
    w-[700px]

    -translate-x-1/2
    -translate-y-1/2

    rounded-full

    bg-[#C6A56A]/[0.04]

    blur-[140px]

    md:block
  "
      />
      <div className="mx-auto max-w-[1280px] px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            relative
            overflow-hidden

            border
            border-[#2A2A31]

            bg-[#161619]

            shadow-[0_25px_80px_rgba(0,0,0,0.28)]
          "
        >
          {/* INNER GLOW */}
          <div
            className="
              absolute
              inset-0

              bg-[radial-gradient(circle_at_top,rgba(198,165,106,0.06),transparent_60%)]
            "
          />

          <div
            className="
              relative
              z-10

              flex
              flex-col

              gap-14

              p-6

              md:grid
              md:grid-cols-[480px_1fr]
              md:gap-[90px]
              md:p-[80px]
            "
          >
            {/* LEFT */}
            <div>
              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.15,
                  duration: 0.8,
                }}
                className="
                  mb-5

                  text-[10px]
                  uppercase
                  tracking-[0.22em]

                  text-[#C6A56A]

                  md:mb-6
                  md:text-[11px]
                  md:tracking-[0.26em]
                "
              >
                Связаться с нами
              </motion.p>

              <motion.h2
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
                  delay: 0.25,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  mb-7

                  text-[38px]
                  font-semibold
                  leading-[0.98]

                  text-[#F5F3F1]

                  sm:text-[46px]

                  md:mb-10
                  md:text-[64px]
                "
              >
                Подберем
                <br />
                идеальную
                <br />
                недвижимость
              </motion.h2>

              <motion.p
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
                  delay: 0.35,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  max-w-full

                  text-[15px]
                  leading-[1.9]

                  text-[#8D8D92]

                  md:max-w-[430px]
                  md:text-[17px]
                  md:leading-[2]
                "
              >
                Оставьте заявку и наш
                эксперт свяжется с вами,
                чтобы подобрать объект
                под ваши цели, бюджет
                и инвестиционные задачи.
              </motion.p>
            </div>

            {/* RIGHT */}
            <motion.div
              initial={{
                opacity: 0,
                x: 30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ApplicationForm
                title="Оставить заявку"
                subtitle="Наш эксперт свяжется с вами в течение 15 минут"
                buttonText="Отправить заявку"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}