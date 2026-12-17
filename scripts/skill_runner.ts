import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-recipe-generator",
  "title": "AI Recipe Generator - Create balanced recipes from available ingredients with macros, substitutions, and prep timelines | Sáng tạo công thức nấu ăn từ nguyên liệu sẵn có kèm định lượng dinh dưỡng và mẹo chế biến",
  "description": "Create balanced recipes from available ingredients with macros, substitutions, and prep timelines. Sáng tạo công thức nấu ăn từ nguyên liệu sẵn có kèm định lượng dinh dưỡng và mẹo chế biến. Target: Home Cooks, Busy Professionals / Người nấu ăn tại nhà.",
  "prompts": [
    "Cook a meal using only or mostly ingredients already in their fridge/pantry (\"What can I make with...\")",
    "Adapt a dish for dietary needs or allergies (keto, vegan, gluten-free, dairy-free, high-protein, low-sodium)",
    "Get estimated calories and protein/carb/fat macros per serving alongside a recipe"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
