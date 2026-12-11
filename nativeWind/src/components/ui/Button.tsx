
import { ActivityIndicator, Pressable, Text } from "react-native";

type ButtonProps = {
  title: string;
  variant?: "primary" | "secondary" | "outline";
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export default function Button({
  title,
  variant = "primary",
  onPress,
  loading = false,
  disabled = false,
}: ButtonProps) {
  const buttonStyles = {
    primary: "bg-blue-600",
    secondary: "bg-gray-600",
    outline: "border border-blue-600 bg-transparent",
  };

  const textStyles = {
    primary: "text-white",
    secondary: "text-white",
    outline: "text-blue-600",
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={`w-full rounded-xl p-4 items-center ${buttonStyles[variant]} ${
        disabled ? "opacity-50" : ""
      }`}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#2563eb" : "#ffffff"} />
      ) : (
        <Text className={`font-semibold text-base ${textStyles[variant]}`}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
