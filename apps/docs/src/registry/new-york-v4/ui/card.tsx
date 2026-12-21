import { cn } from "cn";
import type * as React from "react";

function Card({
	className,
	size = "default",
	variant = "default",
	...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" } & {
	variant?: "default" | "transparent" | "secondary" | "tertiary";
}) {
	return (
		<div
			data-slot="card"
			data-size={size}
			className={cn(
				"group/card bg-surface text-card-foreground relative flex flex-col gap-3 overflow-hidden rounded-3xl p-4 text-sm shadow-(--surface-shadow) has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:p-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
				variant === "transparent" && "bg-transparent shadow-none",
				variant === "secondary" && "bg-surface-secondary shadow-none",
				variant === "tertiary" && "bg-surface-tertiary shadow-none",
				className,
			)}
			{...props}
		/>
	);
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-header"
			className={cn(
				"group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl group-has-[img:first-child]/card:px-4 group-data-[size=sm]/card:group-has-[img:first-child]:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
				className,
			)}
			{...props}
		/>
	);
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-title"
			className={cn(
				"text-foreground text-sm leading-6 font-medium group-data-[size=sm]/card:text-xs",
				className,
			)}
			{...props}
		/>
	);
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-description"
			className={cn("text-muted-foreground text-sm leading-5", className)}
			{...props}
		/>
	);
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-action"
			className={cn(
				"col-start-2 row-span-2 row-start-1 self-start justify-self-end",
				className,
			)}
			{...props}
		/>
	);
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-content"
			className={cn(
				"group-has-[img:first-child]/card:px-4 group-data-[size=sm]/card:group-has-[img:first-child]:px-3",
				className,
			)}
			{...props}
		/>
	);
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="card-footer"
			className={cn(
				"flex items-center rounded-b-xl border-t py-4 group-has-[img:first-child]/card:px-4 group-data-[size=sm]/card:py-3 group-data-[size=sm]/card:group-has-[img:first-child]:px-3",
				className,
			)}
			{...props}
		/>
	);
}

export {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
};
