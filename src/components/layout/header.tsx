"use client";

import Image from "next/image";
import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import { Menu, X } from "lucide-react";

import { navigationLinks } from "@/constants/navigation";

import { Button } from "../ui/button";
import { Container } from "./container";

export function Header() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`
          fixed
          top-0
          left-0
          z-50

          w-full

          transition-all
          duration-700

          ${isScrolled
            ? `
                border-b
                border-white/10

                bg-[#161619]/78

                backdrop-blur-2xl

                shadow-[0_10px_40px_rgba(0,0,0,0.28)]
              `
            : `
                bg-transparent
              `
          }
        `}
      >
        <Container>
          <div
            className="
              flex
              h-[82px]
              items-center
              justify-between
            "
          >
            {/* LEFT */}
            <div className="flex min-w-0 items-center">
              {/* LOGO */}
              <Link
                href="/"
                className="
                  group
                  flex
                  items-center
                  gap-2

                  md:gap-3
                "
              >
                {/* ICON */}
                <Image
                  src="/images/logo-icon.png"
                  alt="logo"
                  width={68}
                  height={68}
                  priority
                  className="
                    h-auto

                    w-[62px]

                    transition-transform
                    duration-500

                    group-hover:scale-[1.04]

                    md:w-[70px]
                  "
                />

                {/* TEXT */}
                <Image
                  src="/images/logo-text.png"
                  alt="logo"
                  width={250}
                  height={50}
                  priority
                  className="
                    hidden

                    h-auto

                    md:block
                    md:w-[210px]
                  "
                />
              </Link>

              {/* DESKTOP NAVIGATION */}
              <nav className="ml-16 hidden xl:block">
                <ul className="flex items-center gap-10">
                  {navigationLinks.map(
                    (link) => {
                      const isActive =
                        pathname ===
                        link.href;

                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className={`
                              group
                              relative

                              pb-[10px]

                              text-[13px]
                              font-medium
                              uppercase
                              tracking-[0.08em]

                              transition-all
                              duration-300

                              ${isActive
                                ? "text-[#F5F3F1]"
                                : "text-[#8A8A90] hover:text-[#F5F3F1]"
                              }
                            `}
                          >
                            {link.label}

                            <span
                              className={`
                                absolute
                                bottom-0
                                left-0

                                h-[1px]

                                bg-[#C6A56A]

                                transition-all
                                duration-500
                                ease-out

                                ${isActive
                                  ? "w-full"
                                  : "w-0 group-hover:w-full"
                                }
                              `}
                            />
                          </Link>
                        </li>
                      );
                    }
                  )}
                </ul>
              </nav>
            </div>

            {/* RIGHT */}
            <div
              className="
                ml-3
                flex
                shrink-0
                items-center
                gap-4
              "
            >
              {/* PHONE */}
              <a
                href="tel:+79261747437"
                className="
                  hidden

                  text-[13px]
                  font-medium
                  tracking-[0.05em]

                  text-[#F5F3F1]

                  transition-all
                  duration-300

                  hover:text-[#C6A56A]

                  lg:block
                "
              >
                +7 (926) 174-74-37
              </a>

              {/* DESKTOP BUTTON */}
              <div className="hidden md:block">
                <Button small>
                  Заявка
                </Button>
              </div>

              {/* BURGER */}
              <button
                onClick={() =>
                  setIsMenuOpen(
                    !isMenuOpen
                  )
                }
                className="
                  flex
                  h-[50px]
                  w-[50px]
                  items-center
                  justify-center

                  border
                  border-[#2A2A31]

                  bg-[#161619]

                  text-[#F5F3F1]

                  transition-all
                  duration-300

                  hover:border-[#C6A56A]
                  hover:text-[#C6A56A]

                  xl:hidden
                "
              >
                {isMenuOpen ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          inset-0
          z-40

          bg-[#111114]/95
          backdrop-blur-2xl

          transition-all
          duration-500

          xl:hidden

          ${isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
          }
        `}
      >
        <div
          className="
            flex
            h-full
            flex-col
            justify-center

            px-5

            md:px-8
          "
        >
          <nav>
            <ul className="space-y-8">
              {navigationLinks.map(
                (link) => {
                  const isActive =
                    pathname ===
                    link.href;

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() =>
                          setIsMenuOpen(
                            false
                          )
                        }
                        className={`
                          text-[28px]
                          font-semibold
                          uppercase
                          tracking-[0.04em]

                          transition-all
                          duration-300

                          ${isActive
                            ? "text-[#C6A56A]"
                            : "text-[#F5F3F1]"
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                }
              )}
            </ul>
          </nav>

          <div className="mt-14">
            <a
              href="tel:+79261747437"
              className="
                block
                mb-8

                text-[18px]

                text-[#8B8B90]
              "
            >
              +7 (926) 174-74-37
            </a>

            <Button>
              Оставить заявку
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}