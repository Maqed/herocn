import { cn } from "cn";
import type * as React from "react";

function Textarea({
	className,
	variant = "default",
	...props
}: React.ComponentProps<"textarea"> & {
	variant?: "default" | "secondary";
}) {
	return (
		<textarea
			data-slot="textarea"
			data-variant={variant}
			className={cn(
				"bg-input text-foreground placeholder:text-muted-foreground flex field-sizing-content min-h-16 w-full rounded-xl px-2.5 py-1.5 text-sm shadow-xs transition-[background-color,box-shadow,opacity,filter] outline-none md:px-3 md:py-2 dark:brightness-100",
				"aria-invalid:not-focus-visible:invalid-field-ring",
				"aria-invalid:focus-visible:invalid-field-ring-focus",
				"not-aria-invalid:focus-visible:focus-field-ring not-aria-invalid:focus-visible:ring-ring",
				"hover:not-focus-visible:data-[variant=secondary]:bg-default dark:hover:not-focus-visible:data-[variant=secondary]:bg-default hover:not-focus-visible:brightness-97 not-dark:hover:not-focus-visible:data-[variant=secondary]:brightness-96 dark:hover:not-focus-visible:brightness-110",
				"data-[variant=secondary]:bg-default data-[variant=secondary]:shadow-none not-dark:data-[variant=secondary]:brightness-100",
				"disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			{...props}
		/>
	);
}

export { Textarea };
