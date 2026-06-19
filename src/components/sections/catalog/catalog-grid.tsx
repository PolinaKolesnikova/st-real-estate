import Image from "next/image";
import Link from "next/link";

type Property = {
  id: string;
  image: string;
  title: string;
  type: string;
  district: string;
  deal: string;
  rooms: number;
  area: string;
  floor: string;
  location: string;
  price: number;
};

type CatalogGridProps = {
  properties: Property[];
};

export function CatalogGrid({
  properties,
}: CatalogGridProps) {
  return (
    <section
      className="
        pb-[90px]

        md:pb-[120px]
      "
    >
      <div className="mx-auto max-w-[1180px] px-4">
        {/* TOP */}
        <div className="mb-10">
          <h2
            className="
              mb-2

              text-[38px]
              font-semibold

              text-[#EEEBE8]

              md:text-[52px]
            "
          >
            Каталог
          </h2>

          <p
            className="
              text-[15px]

              text-[#908E8E]

              md:text-[16px]
            "
          >
            Найдено объектов: {properties.length}
          </p>
        </div>

        {/* EMPTY */}
        {properties.length === 0 && (
          <div
            className="
              flex
              h-[260px]

              items-center
              justify-center

              border
              border-[#908E8E]/20

              bg-[#161619]

              md:h-[300px]
            "
          >
            <p
              className="
                text-[16px]

                text-[#908E8E]

                md:text-[18px]
              "
            >
              Объекты не найдены
            </p>
          </div>
        )}

        {/* GRID */}
        {properties.length > 0 && (
          <div
            className="
              grid
              grid-cols-1

              gap-6

              sm:grid-cols-2

              xl:grid-cols-3
              xl:gap-8
            "
          >
            {properties.map((property) => (
              <Link
                key={property.id}
                href={`/catalog/${property.id}`}
                className="
                  group
                  relative

                  overflow-hidden

                  border
                  border-[#2A2A31]

                  bg-[#161619]

                  transition-all
                  duration-700

                  md:hover:-translate-y-[4px]
                  md:hover:border-[#C6A56A]/60
                  md:hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                "
              >
                {/* GLOW */}
                <div
                  className="
                    absolute
                    inset-0
                    z-0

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

                      bg-[radial-gradient(circle_at_top,rgba(198,165,106,0.08),transparent_60%)]
                    "
                  />
                </div>

                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <div
                    className="
                      absolute
                      inset-0
                      z-[1]

                      bg-gradient-to-t
                      from-black/30
                      to-transparent

                      opacity-0

                      transition-all
                      duration-700

                      group-hover:opacity-100
                    "
                  />

                  {/* BADGE */}
                  <div
                    className="
                      absolute
                      left-4
                      top-4
                      z-10

                      border
                      border-white/10

                      bg-[#1C1C21]/85
                      backdrop-blur-md

                      px-3
                      py-2

                      text-[10px]
                      uppercase
                      tracking-[0.18em]

                      text-[#F5F3F1]

                      md:left-5
                      md:top-5
                      md:px-4
                    "
                  >
                    {property.type}
                  </div>

                  <Image
                    src={property.image}
                    alt={property.title}
                    width={400}
                    height={260}
                    className="
                      h-[220px]
                      w-full

                      object-cover

                      transition-all
                      duration-[1600ms]

                      group-hover:scale-[1.08]

                      md:h-[280px]
                    "
                  />
                </div>

                {/* CONTENT */}
                <div
                  className="
                    relative
                    z-10

                    p-5

                    md:p-7
                  "
                >
                  {/* PRICE */}
                  <p
                    className="
                      mb-4

                      text-[22px]
                      font-semibold

                      text-[#E5C27A]

                      md:text-[24px]
                    "
                  >
                    {property.price.toLocaleString(
                      "ru-RU"
                    )} ₽
                  </p>

                  {/* TITLE */}
                  <h3
                    className="
                      mb-3

                      text-[18px]
                      font-medium
                      leading-[1.45]

                      text-[#F5F3F1]

                      transition-all
                      duration-500

                      md:text-[21px]

                      group-hover:translate-y-[-2px]
                    "
                  >
                    {property.title}
                  </h3>

                  {/* LOCATION */}
                  <p
                    className="
                      mb-6

                      text-[14px]
                      leading-[1.7]

                      text-[#8A8A90]

                      md:mb-7
                    "
                  >
                    {property.location}
                  </p>

                  {/* LINE */}
                  <div
                    className="
                      mb-5

                      border-t
                      border-white/10

                      md:mb-6
                    "
                  />

                  {/* INFO */}
                  <div
                    className="
                      flex
                      flex-wrap

                      gap-4

                      text-[13px]
                      tracking-[0.04em]

                      text-[#9A9AA0]

                      md:gap-5
                    "
                  >
                    <span>{property.area}</span>

                    {property.rooms > 0 && (
                      <span>
                        {property.rooms} комнаты
                      </span>
                    )}

                    {property.floor && (
                      <span>{property.floor}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}