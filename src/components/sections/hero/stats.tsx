"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "5+",
    label: "Лет на рынке",
  },

  {
    value: "2000+",
    label: "Закрытых сделок",
  },

  {
    value: "₽ 30 млн",
    label: "Объем сделок",
  },

  {
    value: "98%",
    label: "Довольных клиентов",
  },
];

const container = {
  hidden: {},

  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
    },
  },
};

export function Stats() {
  return (
    <section
      className="
        relative

        overflow-hidden

        border-y
        border-white/10

        bg-[#161619]
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute
          inset-0

          bg-[radial-gradient(circle_at_center,rgba(198,165,106,0.05),transparent_70%)]
        "
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="
          relative
          z-10

          grid
          grid-cols-1

          md:grid-cols-4
        "
      >
        {stats.map((item) => (
          <motion.div
            key={item.label}
            variants={itemVariants}
            className="
              group

              relative

              flex
              flex-col
              items-center
              justify-center

              overflow-hidden

              py-10

              border-b
              border-white/10

              transition-all
              duration-700

              hover:bg-[#1C1C21]

              last:border-b-0

              md:py-12
              md:border-b-0
              md:border-r

              md:last:border-r-0
            "
          >
            {/* HOVER GLOW */}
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

                  bg-[radial-gradient(circle_at_center,rgba(198,165,106,0.08),transparent_70%)]
                "
              />
            </div>

            <h3
              className="
                relative
                z-10

                mb-3

                text-[36px]
                font-semibold
                tracking-[-0.03em]

                text-[#E5C27A]

                transition-all
                duration-500

                group-hover:scale-[1.03]

                md:mb-4
                md:text-[42px]
              "
            >
              {item.value}
            </h3>

            <p
              className="
                relative
                z-10

                text-center

                text-[12px]
                uppercase
                tracking-[0.18em]

                text-[#8B8B90]

                md:text-[11px]
                md:tracking-[0.22em]
              "
            >
              {item.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}