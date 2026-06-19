"use client";

import { useState } from "react";

import {
  ChevronDown,
  Check,
} from "lucide-react";

type CatalogFiltersProps = {
  search: string;
  setSearch: (value: string) => void;

  deal: string;
  setDeal: (value: string) => void;

  type: string;
  setType: (value: string) => void;

  district: string;
  setDistrict: (value: string) => void;

  rooms: string;
  setRooms: (value: string) => void;

  maxPrice: number;
  setMaxPrice: (value: number) => void;
};

type SelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function LuxurySelect({
  label,
  value,
  options,
  onChange,
}: SelectProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* LABEL */}
      <p
        className="
          mb-3

          text-[12px]
          uppercase

          text-[#908E8E]
        "
      >
        {label}
      </p>

      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          h-[56px]
          w-full
          items-center
          justify-between

          border
          border-[#908E8E]/20

          bg-[#1C1C21]

          px-5

          text-[15px]
          text-[#EEEBE8]

          transition-all
          duration-300

          hover:border-[#E5C27A]/40
        "
      >
        {value}

        <ChevronDown
          size={16}
          className={`
            text-[#908E8E]

            transition-transform
            duration-300

            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          className="
            absolute
            left-0
            top-[72px]
            z-50

            w-full

            overflow-hidden

            border
            border-[#908E8E]/20

            bg-[#1C1C21]

            shadow-[0_10px_40px_rgba(0,0,0,0.45)]
          "
        >
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className="
                flex
                h-[52px]
                w-full
                items-center
                justify-between

                border-b
                border-[#908E8E]/10

                px-5

                text-left
                text-[15px]

                text-[#EEEBE8]

                transition-all
                duration-200

                hover:bg-[#161619]
                hover:text-[#E5C27A]

                last:border-b-0
              "
            >
              {option}

              {value === option && (
                <Check
                  size={16}
                  className="text-[#E5C27A]"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function CatalogFilters({
  search,
  setSearch,

  deal,
  setDeal,

  type,
  setType,

  district,
  setDistrict,

  rooms,
  setRooms,

  maxPrice,
  setMaxPrice,
}: CatalogFiltersProps) {
  return (
    <section
      className="
        bg-[#161619]

        pb-[50px]
        pt-[24px]
      "
    >
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="py-8">
          {/* SEARCH */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Поиск недвижимости..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
                h-[60px]
                w-full

                border
                border-[#908E8E]/20

                bg-[#1C1C21]

                px-5

                text-[15px]
                text-[#EEEBE8]

                outline-none

                transition-all
                duration-300

                placeholder:text-[#5F5F63]

                focus:border-[#E5C27A]
              "
            />
          </div>

          {/* FILTERS */}
          <div
            className="
    grid
    grid-cols-1
    gap-5

    sm:grid-cols-2

    lg:grid-cols-3

    xl:grid-cols-5
    xl:gap-6
  "
          >
            <LuxurySelect
              label="Сделка"
              value={deal}
              onChange={setDeal}
              options={[
                "Все",
                "Купить",
                "Снять",
              ]}
            />

            <LuxurySelect
              label="Тип"
              value={type}
              onChange={setType}
              options={[
                "Все",
                "Квартира",
                "Дом",
                "Участок",
              ]}
            />

            <LuxurySelect
              label="Район"
              value={district}
              onChange={setDistrict}
              options={[
                "Все",
                "Москва",
                "Лосино-Петровский",
                "Подмосковье",
              ]}
            />

            <LuxurySelect
              label="Комнаты"
              value={rooms}
              onChange={setRooms}
              options={[
                "Все",
                "1",
                "2",
                "3",
                "4",
                "5",
              ]}
            />

            {/* PRICE */}
            <div>
              <div
                className="
                  mb-3

                  flex
                  justify-between

                  text-[12px]
                  uppercase

                  text-[#908E8E]
                "
              >
                <span>Цена</span>

                <span>
                  {maxPrice.toLocaleString("ru-RU")} ₽
                </span>
              </div>

              <div
                className="
                  flex
                  h-[56px]
                  items-center

                  border
                  border-[#908E8E]/20

                  bg-[#1C1C21]

                  px-4
                "
              >
                <input
                  type="range"
                  min="100000"
                  max="50000000"
                  step="100000"
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Number(e.target.value))
                  }
                  className="
                    w-full

                    accent-[#E5C27A]
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}