import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { installCommand } from "../config";
import { getPackage } from "../registry";
import type { CssObject, RegistryItem } from "../types";
import { normalizeName } from "../utils/normalize";
import { notFoundComponent, text } from "../utils/text";

// Registry cssVars keys are stored without the leading `--` (shadcn adds it on
// install). Accept both forms so the output is valid CSS either way.
function withDashes(key: string): string {
  return key.startsWith("--") ? key : `--${key}`;
}

function varsBlock(selector: string, vars?: Record<string, string>): string {
  if (!vars || Object.keys(vars).length === 0) return "";
  const body = Object.entries(vars)
    .map(([key, value]) => `  ${withDashes(key)}: ${value};`)
    .join("\n");
  return `${selector} {\n${body}\n}`;
}

function cssObjectToString(obj: CssObject, indent = ""): string {
  return Object.entries(obj)
    .map(([key, value]) => {
      if (typeof value === "string") return `${indent}${key}: ${value};`;
      // `"@apply …": {}` is a single statement, not a nested block.
      if (key.startsWith("@apply") && Object.keys(value).length === 0) {
        return `${indent}${key};`;
      }
      const inner = cssObjectToString(value, `${indent}  `);
      return `${indent}${key} {\n${inner}\n${indent}}`;
    })
    .join("\n");
}

function formatComponent(pkg: RegistryItem): string {
  const sections: string[] = [`# ${pkg.name}`, `Type: ${pkg.type}`];

  const deps = pkg.dependencies?.length ? pkg.dependencies.join(", ") : "none";
  sections.push(`Dependencies: ${deps}`);

  const regDeps = pkg.registryDependencies?.length
    ? pkg.registryDependencies.join(", ")
    : "none";
  sections.push(`Registry dependencies: ${regDeps}`);

  sections.push(`Install:\n\n\`\`\`bash\n${installCommand(pkg.name)}\n\`\`\``);

  const files = pkg.files ?? [];
  for (const file of files) {
    sections.push(`## ${file.path}`);
    if (file.content) {
      sections.push(`\`\`\`tsx\n${file.content}\n\`\`\``);
    } else {
      sections.push(`No source content (${file.type}).`);
    }
  }

  const cssVars = pkg.cssVars;
  if (cssVars) {
    const blocks = [
      varsBlock(":root", cssVars.light),
      varsBlock(".dark", cssVars.dark),
      varsBlock("@theme inline", cssVars.theme),
    ].filter(Boolean);
    if (blocks.length > 0) {
      sections.push(
        `## CSS variables\n\n\`\`\`css\n${blocks.join("\n\n")}\n\`\`\``,
      );
    }
  }

  if (pkg.css && Object.keys(pkg.css).length > 0) {
    sections.push(
      `## CSS utilities\n\n\`\`\`css\n${cssObjectToString(pkg.css)}\n\`\`\``,
    );
  }

  return sections.join("\n\n");
}

export function registerGetComponent(server: McpServer): void {
  server.registerTool(
    "get_component",
    {
      description:
        'Fetch the herocn registry package for a component, including source files, dependencies, css variables, and the install command. Provide the component name, e.g. "button".',
      inputSchema: {
        name: z
          .string()
          .describe('Component name, e.g. "button" or "accordion".'),
      },
    },
    async ({ name }) => {
      const normalized = normalizeName(name);
      if (!normalized) return text("Invalid component name.");

      const pkg = await getPackage(normalized);
      if (!pkg) return notFoundComponent(normalized);

      return text(formatComponent(pkg));
    },
  );
}
