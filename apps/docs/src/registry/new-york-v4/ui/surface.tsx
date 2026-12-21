import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const surfaceVariants = cva(
	"group/surface text-foreground relative border-none",
	{
		variants: {
			variant: {
				default: "bg-surface",
				secondary: "bg-surface-secondary",
				tertiary: "bg-surface-tertiary",
				transparent: "bg-transparent",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	},
);

function Surface({
	className,
	variant,
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof surfaceVariants>) {
	return (
		<div
			data-slot="surface"
			className={cn(surfaceVariants({ variant }), className)}
			{...props}
		/>
	);
}

export { Surface };
