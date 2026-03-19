import { cn } from "@/lib/utils";

type SectionContainerProps = React.ComponentProps<"section">;

export function SectionContainer({
  className,
  children,
  ...props
}: SectionContainerProps) {
  return (
    <section className={cn("px-5 sm:px-6 lg:px-8", className)} {...props}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}
