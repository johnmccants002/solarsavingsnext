import { AppInput } from "@/components/ui/AppInput";

type PercentageInputProps = Omit<
  React.ComponentProps<typeof AppInput>,
  "suffix" | "inputMode"
>;

export function PercentageInput(props: PercentageInputProps) {
  return <AppInput inputMode="decimal" suffix="%" {...props} />;
}
