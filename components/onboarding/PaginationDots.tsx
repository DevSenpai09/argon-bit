import { View } from "react-native";

interface PaginationDotsProps {
  total: number;
  current: number;
}

export default function PaginationDots({
  total,
  current,
}: PaginationDotsProps) {
  return (
    <View className="flex flex-row justify-center items-center gap-2">
      {[...Array(total)].map((_, index) => (
        <View
          key={index}
          className={`w-6 h-2 rounded-full ${
            index <= current ? "bg-[#1FA747]" : "bg-[#E8E8E8]"
          }`}
        ></View>
      ))}
    </View>
  );
}
