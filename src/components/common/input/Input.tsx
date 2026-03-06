import { DetailedHTMLProps, InputHTMLAttributes, ReactNode } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils/cn";

const inputContainer = cva(["flex items-center"], {
  variants: {
    variant: {
      primary: "border-2 border-zinc-400 p-2 rounded-md",
    },
    size: {
      full: "",
      auto: "",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "full",
  },
});

const input = cva(["outline-none placeholder:font-medium w-full flex-1"], {
  variants: {
    variant: {
      primary: "",
    },
    size: {
      full: "w-full",
      auto: "w-auto",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "full",
  },
});

type Props = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  VariantProps<typeof input> & {
    name: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    onLeftIconClick?: () => void;
    onRightIconClick?: () => void;
  };

export default function Input({
  variant,
  size,
  className,
  leftIcon,
  rightIcon,
  onLeftIconClick,
  onRightIconClick,
  name,
  ...props
}: Props) {
  const { register } = useFormContext();

  return (
    <div className={cn(inputContainer({ variant, size, className }))}>
      {leftIcon && (
        <span
          onClick={() => onLeftIconClick && onLeftIconClick()}
          className={cn("mr-2 text-lg", onLeftIconClick && "cursor-pointer")}
        >
          {leftIcon}
        </span>
      )}
      <input
        {...props}
        {...register(name)}
        onKeyDown={(e) => {
          if (props.type === "tel") {
            const allowedKeys = [
              "Backspace",
              "Delete",
              "ArrowLeft",
              "ArrowRight",
              "Tab",
              "Home",
              "End",
            ];

            if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
              e.preventDefault();
            }
          }
        }}
        className={cn(input({ variant, size }))}
      />
      {rightIcon && (
        <span
          onClick={() => onRightIconClick && onRightIconClick()}
          className={cn("ml-2 text-lg", onRightIconClick && "cursor-pointer")}
        >
          {rightIcon}
        </span>
      )}
    </div>
  );
}
