"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "cn";

function RadioGroup({
	className,
	variant = "default",
	...props
}: RadioGroupPrimitive.Props & { variant?: "default" | "secondary" }) {
	return (
		<RadioGroupPrimitive
			data-slot="radio-group"
			data-variant={variant}
			className={cn("group/radio-group grid w-full gap-3", className)}
			{...props}
		/>
	);
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
	return (
		<RadioPrimitive.Root
			data-slot="radio-group-item"
			className={cn(
				"group/radio-group-item peer not-aria-invalid:focus-visible:focus-ring aria-invalid:not-focus-visible:invalid-field-ring aria-invalid:focus-visible:invalid-field-ring-focus bg-input data-checked:bg-primary data-checked:text-primary-foreground group-data-[variant=secondary]/radio-group:data-unchecked:bg-default relative flex aspect-square size-4 shrink-0 rounded-3xl border-none shadow-(--field-shadow) brightness-100 transition-[color,background-color,box-shadow,opacity,scale,filter] duration-200 outline-none group-data-[variant=secondary]/radio-group:shadow-none after:absolute after:-inset-x-3 after:-inset-y-2 active:scale-90 disabled:cursor-not-allowed disabled:opacity-50 hover:data-unchecked:brightness-97 dark:hover:data-unchecked:brightness-125",
				className,
			)}
			{...props}
		>
			<RadioPrimitive.Indicator
				data-slot="radio-group-indicator"
				className="flex size-4 items-center justify-center"
			>
				<span className="bg-primary-foreground absolute start-1/2 top-1/2 size-1.75 -translate-x-1/2 -translate-y-1/2 rounded-3xl transition-transform duration-200 group-active/radio-group-item:scale-120 rtl:translate-x-1/2" />
			</RadioPrimitive.Indicator>
		</RadioPrimitive.Root>
	);
}

export { RadioGroup, RadioGroupItem };
