import { ButtonHTMLAttributes } from "react";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  small?: boolean;
}

export function Button({
  children,
  className = "",
  small = false,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`
        flex
        items-center
        justify-center

        ${small
          ? "h-[48px] px-8 text-[12px]"
          : "h-[58px] px-12 text-[13px]"
        }

        rounded-[2px]

        border
        border-[#C9A45C]

        bg-gradient-to-b
        from-[#C9A45C]
        to-[#E5C27A]

        text-[#1C1C21]
        font-semibold
        uppercase
        tracking-[0.08em]

        transition-all
        duration-300

        hover:brightness-110

        active:scale-[0.98]

        ${className}
      `}
    >
      {children}
    </button>
  );
}