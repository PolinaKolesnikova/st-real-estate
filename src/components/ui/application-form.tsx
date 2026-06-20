"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  compact?: boolean;
};

export function ApplicationForm({
  title = "Оставить заявку",
  subtitle = "Наш эксперт свяжется с вами в течение 24 часов",
  buttonText = "Отправить заявку",
  compact = false,
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
    emailFormat: false,
  });

  const [success, setSuccess] = useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const newErrors = {
      name: name.trim() === "",
      phone: phone.trim() === "",
      email: email.trim() === "",
      emailFormat:
        email.trim() !== "" &&
        !validateEmail(email),
    };

    setErrors(newErrors);

    if (
      newErrors.name ||
      newErrors.phone ||
      newErrors.email ||
      newErrors.emailFormat
    ) {
      return;
    }

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Ошибка отправки"
        );
      }

      setSuccess(true);

      setName("");
      setPhone("");
      setEmail("");
      setMessage("");

      setTimeout(() => {
        setSuccess(false);
      }, 4000);
    } catch (error) {
      alert(
        "Не удалось отправить заявку"
      );
    }
  };
    e.preventDefault();

    const newErrors = {
      name: name.trim() === "",
      phone: phone.trim() === "",
      email: email.trim() === "",
      emailFormat:
        email.trim() !== "" &&
        !validateEmail(email),
    };

    setErrors(newErrors);

    if (
      newErrors.name ||
      newErrors.phone ||
      newErrors.email ||
      newErrors.emailFormat
    ) {
      return;
    }

    setSuccess(true);

    setName("");
    setPhone("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <div
      className="
        border
        border-[#3A3A42]

        bg-[#161619]

        p-6

        md:p-10
      "
    >
      {/* TITLE */}
      <h2
        className={`
          mb-4

          font-semibold

          text-[#F5F3F1]

          ${compact
            ? "text-[24px] md:text-[28px]"
            : "text-[28px] md:text-[34px]"
          }
        `}
      >
        {title}
      </h2>

      {/* SUBTITLE */}
      <p
        className="
          mb-8

          w-full

          text-[15px]
          leading-[1.8]

          text-[#8B8B90]

          md:mb-10
          md:max-w-[360px]
          md:text-[16px]
        "
      >
        {subtitle}
      </p>

      {/* SUCCESS */}
      {success && (
        <div
          className="
            mb-6

            border
            border-[#C6A56A]

            bg-[#1F1B13]

            px-5
            py-4

            text-[14px]

            text-[#E5C27A]
          "
        >
          Заявка успешно отправлена
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* NAME + PHONE */}
        <div
          className="
            grid
            gap-5

            md:grid-cols-2
          "
        >
          <div>
            <input
              type="text"
              placeholder="Ваше имя*"
              value={name}
              onChange={(e) => {
                setName(e.target.value);

                setErrors({
                  ...errors,
                  name: false,
                });
              }}
              className={`
                h-[58px]
                w-full

                border

                bg-transparent

                px-5

                text-[#F5F3F1]

                outline-none

                transition-all
                duration-300

                placeholder:text-[#6F6F74]

                ${errors.name
                  ? "border-red-500"
                  : "border-[#34343B] focus:border-[#C6A56A]"
                }
              `}
            />

            {errors.name && (
              <p className="mt-2 text-[13px] text-red-400">
                Укажите имя
              </p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Телефон*"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);

                setErrors({
                  ...errors,
                  phone: false,
                });
              }}
              className={`
                h-[58px]
                w-full

                border

                bg-transparent

                px-5

                text-[#F5F3F1]

                outline-none

                transition-all
                duration-300

                placeholder:text-[#6F6F74]

                ${errors.phone
                  ? "border-red-500"
                  : "border-[#34343B] focus:border-[#C6A56A]"
                }
              `}
            />

            {errors.phone && (
              <p className="mt-2 text-[13px] text-red-400">
                Укажите телефон
              </p>
            )}
          </div>
        </div>

        {/* EMAIL */}
        <div>
          <input
            type="email"
            placeholder="Email*"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);

              setErrors({
                ...errors,
                email: false,
                emailFormat: false,
              });
            }}
            className={`
              h-[58px]
              w-full

              border

              bg-transparent

              px-5

              text-[#F5F3F1]

              outline-none

              transition-all
              duration-300

              placeholder:text-[#6F6F74]

              ${errors.email ||
                errors.emailFormat
                ? "border-red-500"
                : "border-[#34343B] focus:border-[#C6A56A]"
              }
            `}
          />

          {errors.email && (
            <p className="mt-2 text-[13px] text-red-400">
              Укажите email
            </p>
          )}

          {errors.emailFormat && (
            <p className="mt-2 text-[13px] text-red-400">
              Некорректный email
            </p>
          )}
        </div>

        {/* MESSAGE */}
        <textarea
          placeholder="Ваш запрос или предложение"
          rows={5}
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          className="
            w-full

            resize-none

            border
            border-[#34343B]

            bg-transparent

            px-5
            py-5

            text-[#F5F3F1]

            outline-none

            transition-all
            duration-300

            placeholder:text-[#6F6F74]

            focus:border-[#C6A56A]
          "
        />

        {/* BUTTON */}
        <button
          type="submit"
          className="
            flex
            h-[58px]
            w-full

            items-center
            justify-center
            gap-3

            border
            border-[#C6A56A]

            bg-[#C6A56A]

            text-[12px]
            font-medium
            uppercase
            tracking-[0.16em]

            text-[#1C1C21]

            transition-all
            duration-300

            hover:bg-transparent
            hover:text-[#C6A56A]

            md:h-[62px]
            md:text-[13px]
          "
        >
          <Send size={16} />
          {buttonText}
        </button>
      </form>
    </div>
  );
}