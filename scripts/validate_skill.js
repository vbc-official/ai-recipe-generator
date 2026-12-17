#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
