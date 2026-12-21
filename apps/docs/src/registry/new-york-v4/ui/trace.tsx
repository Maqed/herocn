import { cn } from "cn";
import { ChevronRightIcon } from "lucide-react";
import type * as React from "react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/registry/new-york-v4/ui/collapsible";

function Trace({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="trace"
			className={cn(
				"*:has-[>[data-slot=trace-line]]:focus-visible:focus-ring flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:-mx-1 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-lg *:has-[>[data-slot=trace-line]]:px-1 *:has-[>[data-slot=trace-line]]:py-0.5 *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:outline-none",
				className,
			)}
			{...props}
		/>
	);
}

function TraceLine({
	className,
	status,
	...props
}: React.ComponentProps<"span"> & {
	status?: "running" | "error" | "pending";
}) {
	return (
		<span
			data-slot="trace-line"
			data-status={status}
			className={cn(
				"data-[status=running]:*:data-[slot=trace-title]:shimmer in-[a:hover,button:hover]:text-foreground text-muted-foreground data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=error]:text-destructive -mx-1 flex w-fit max-w-full min-w-0 items-center gap-2 rounded-md px-1 py-0.5 text-sm transition-colors in-[a,button]:m-0 in-[a,button]:cursor-pointer in-[a,button]:p-0 data-[status=pending]:opacity-60",
				className,
			)}
			{...props}
		/>
	);
}

function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-icon"
			aria-hidden="true"
			className={cn(
				"flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ms-1",
				className,
			)}
			{...props}
		/>
	);
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-title"
			className={cn("motion-reduce:shimmer-none min-w-0 truncate", className)}
			{...props}
		/>
	);
}

function TraceDescription({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="trace-description"
			className={cn(
				"text-muted-foreground/70 shrink-0 tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

function TraceCollapsible({
	className,
	...props
}: Omit<React.ComponentProps<typeof Collapsible>, "open"> &
	(
		| { open?: undefined }
		| {
				open: boolean;
				onOpenChange: NonNullable<
					React.ComponentProps<typeof Collapsible>["onOpenChange"]
				>;
		  }
	)) {
	return (
		<Collapsible
			data-slot="trace-collapsible"
			className={cn("flex w-full min-w-0 flex-col", className)}
			{...props}
		/>
	);
}

function TraceCollapsibleTrigger({
	className,
	children,
	...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
	return (
		<CollapsibleTrigger
			data-slot="trace-collapsible-trigger"
			className={cn(
				"group/trace-collapsible-trigger focus-visible:focus-ring text-muted-foreground hover:text-foreground has-data-[status=error]:text-destructive -mx-1 flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-lg px-1 py-0.5 text-start transition-colors outline-none",
				className,
			)}
			{...props}
		>
			{children}
			<TraceIcon className="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
				<ChevronRightIcon />
			</TraceIcon>
		</CollapsibleTrigger>
	);
}

function TraceCollapsibleContent({
	className,
	children,
	...props
}: React.ComponentProps<typeof CollapsibleContent>) {
	return (
		<CollapsibleContent
			data-slot="trace-collapsible-content"
			className="h-(--collapsible-panel-height) min-w-0 overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0"
			{...props}
		>
			<div
				data-slot="trace-collapsible-content-inner"
				className={cn(
					"text-muted-foreground ms-[calc(--spacing(2)-1px)] mt-2 mb-2 min-w-0 border-s ps-4 pe-2 leading-relaxed wrap-break-word",
					className,
				)}
			>
				{children}
			</div>
		</CollapsibleContent>
	);
}

export {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
};
