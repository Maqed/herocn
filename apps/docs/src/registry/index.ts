import type { Registry, RegistryItem } from "shadcn/schema";
import { siteConfig } from "@/lib/config";
import { getRegistryItemInstallationAlias } from "@/lib/utils";
import { blocks } from "./registry-blocks";
import { charts } from "./registry-charts";
import { examples } from "./registry-examples";
import { hooks } from "./registry-hooks";
import { ui } from "./registry-ui";
import { css, cssVars } from "./shared";

// The shadcn CLI adds the `--` prefix to cssVars keys itself, so keys that already
// carry it install as `--radius: var(----radius)` inside `@theme inline`.
type CssVars = NonNullable<RegistryItem["cssVars"]>;

const toRegistryCssVars = (vars: CssVars): CssVars =>
	Object.fromEntries(
		Object.entries(vars).map(([scope, entries]) => [
			scope,
			Object.fromEntries(
				Object.entries(entries ?? {}).map(([key, value]) => [
					key.replace(/^--/, ""),
					value,
				]),
			),
		]),
	);

const withRegistryCssVars = <T extends { cssVars?: CssVars }>(item: T): T =>
	item.cssVars ? { ...item, cssVars: toRegistryCssVars(item.cssVars) } : item;

// Shared between index and style for backward compatibility.
export const HEROCN_REGISTRY_STYLE = {
	type: "registry:style",
	dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
	devDependencies: ["tw-animate-css"],
	registryDependencies: ["utils", getRegistryItemInstallationAlias("ui")],
	cssVars: toRegistryCssVars(cssVars),
	css,
	files: [],
} satisfies Omit<RegistryItem, "name">;

export const registry = {
	name: "herocn",
	homepage: siteConfig.url,
	items: (
		[
			{
				name: "index",
				...HEROCN_REGISTRY_STYLE,
			},
			{
				name: "style",
				...HEROCN_REGISTRY_STYLE,
			},
			...ui,
			...hooks,
			...examples,
			...blocks,
			...charts,
		] satisfies Registry["items"]
	).map(withRegistryCssVars),
} satisfies Registry;
