import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "outline";
  className?: string;
  textClassName?: string;
  prefixIcon?: React.ReactNode;
}

export default function Button({
  title,
  variant = "primary",
  className = "",
  textClassName = "",
  prefixIcon,
  ...props
}: ButtonProps) {
  const baseStyles =
    "w-full h-16 flex gap-2 flex-row rounded-lg items-center justify-center";
  const primaryStyles = "bg-[#1FA747]";
  const outlineStyles = "border border-[#959595]";

  const textBaseStyles = "text-[20px] font-poppins-semibold text-center";
  const textPrimaryStyles = "text-white";
  const textOutlineStyles = "text-black";

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className={`${baseStyles} ${
        variant === "primary" ? primaryStyles : outlineStyles
      } ${className}`}
      {...props}
    >
      {prefixIcon}
      <Text
        className={`${textBaseStyles} ${
          variant === "primary" ? textPrimaryStyles : textOutlineStyles
        } ${textClassName}`}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
