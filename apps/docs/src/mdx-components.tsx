import { cn } from "cn";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { ApiRefTable } from "@/components/api-ref-table";
import { CodeBlockCommand } from "@/components/code-block-command";
import { CodeTabs } from "@/components/code-tabs";
import { ComponentPreview } from "@/components/component-preview";
import { ComponentSource } from "@/components/component-source";
import { ComponentsList } from "@/components/components-list";
import { MdxCodeBlock } from "@/components/mdx-code-block";
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@/registry/new-york-v4/ui/tabs";
import { ComponentPreviewTabs } from "./components/component-preview-tabs";
import { RenderCSSShared } from "./components/render-css-shared";

function LinkedCard({
	className,
	...props
}: React.ComponentProps<typeof Link>) {
	return (
		<Link
			className={cn(
				"bg-surface text-surface-foreground hover:bg-surface/80 flex w-full flex-col items-center rounded-xl p-6 transition-colors sm:p-10",
				className,
			)}
			{...props}
		/>
	);
}

function Step({ className, ...props }: React.ComponentProps<"h3">) {
	return (
		<h3
			className={cn(
				"mt-8 scroll-m-32 text-lg font-medium tracking-tight",
				className,
			)}
			{...props}
		/>
	);
}

function Steps({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"steps [&>h3]:step mb-12 [counter-reset:step] md:ml-4 md:border-l md:pl-8",
				className,
			)}
			{...props}
		/>
	);
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
	return {
		...defaultMdxComponents,
		pre: ({ ref: _ref, ...props }: React.ComponentProps<"pre">) => (
			// @ts-expect-error - fumadocs passes pre props (title, icon) that map to MdxCodeBlock
			<MdxCodeBlock {...props} />
		),
		...components,
		ComponentsList,
		ComponentPreview,
		ComponentSource,
		ComponentPreviewTabs,
		CodeTabs,
		Tabs,
		CodeBlockCommand,
		TabsContent,
		TabsList,
		ApiRefTable,
		RenderCSSShared,
		TabsTrigger,
		LinkedCard,
		Step,
		Steps,
	};
}
