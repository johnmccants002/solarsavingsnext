import { AppInput } from "@/components/ui/AppInput";

type CurrencyInputProps = Omit<
  React.ComponentProps<typeof AppInput>,
  "prefix" | "inputMode"
>;

export function CurrencyInput(props: CurrencyInputProps) {
  return <AppInput inputMode="decimal" prefix="$" {...props} />;
}
