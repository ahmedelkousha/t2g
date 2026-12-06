import type { ComponentProps } from "react";
import { TextScramble } from "@/components/wensity/text-scramble";

type TextDecodeProps = Omit<ComponentProps<typeof TextScramble>, "text"> & {
  text: string;
};

export default function TextDecode({
  as = "span",
  trigger = ["view", "hover"],
  characters = "alphanumeric",
  ...props
}: TextDecodeProps) {
  return (
    <TextScramble
      as={as}
      trigger={trigger}
      characters={characters}
      {...props}
    />
  );
}