import { registry } from "@/registry";
import { getRegistryItem } from "./registry";

export async function getPackage(name: string) {
	const item = await getRegistryItem(name);

	if (!item) {
		throw new Error(`Package "${name}" not found`);
	}

	return item;
}

// These have dedicated routes in src/app/r/<name>.json.
const STATIC_ROUTES = new Set(["index", "style", "ui", "registry"]);

// Every item listed in registry.json must be served at /r/{name}.json,
// otherwise the static export 404s and registry health checks fail.
export async function getAllPackageNames(): Promise<string[]> {
	return [
		...new Set(
			registry.items
				.map((item) => item.name)
				.filter((name) => !STATIC_ROUTES.has(name)),
		),
	];
}
