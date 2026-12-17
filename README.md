# AI Recipe Generator

> **EN:** Create balanced recipes from available ingredients with macros, substitutions, and prep timelines | **VI:** Sáng tạo công thức nấu ăn từ nguyên liệu sẵn có kèm định lượng dinh dưỡng và mẹo chế biến
> **Target Users / Đối tượng:** Home Cooks, Busy Professionals / Người nấu ăn tại nhà | **Group:** Global Bilingual | **Categories:** `Lifestyle`

Create balanced recipes from available ingredients with macros, substitutions, and prep timelines. Sáng tạo công thức nấu ăn từ nguyên liệu sẵn có kèm định lượng dinh dưỡng và mẹo chế biến.

---

## When to Use / Khi nào sử dụng

- Cook a meal using only or mostly ingredients already in their fridge/pantry ("What can I make with...").
- Adapt a dish for dietary needs or allergies (keto, vegan, gluten-free, dairy-free, high-protein, low-sodium).
- Get estimated calories and protein/carb/fat macros per serving alongside a recipe.
- Plan a fast weeknight dinner with clear step-by-step timing and minimal cleanup.
- Gợi ý món ngon từ các nguyên liệu đang có sẵn trong tủ lạnh hoặc bếp.

## Workflow / Quy trình thực hiện

1. **Pantry-First Dish Selection (Chọn món từ nguyên liệu sẵn có)**
2. **Ingredient Scaling & Substitutions (Định lượng & Thay thế linh hoạt)**
3. **Parallel Mise-en-Place Timeline (Lộ trình sơ chế & nấu song song)**
4. **Estimated Nutrition & Macros (Ước tính dinh dưỡng & Macros)**
5. **Chef's Tips & Storage (Mẹo đầu bếp & Bảo quản)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-recipe-generator/SKILL.md](./skills/ai-recipe-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-recipe-generator/references/templates.md](./skills/ai-recipe-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-recipe-generator.git
```

### Antigravity (Plugin)
Copy `ai-recipe-generator/` into your plugins directory / Chép thư mục `ai-recipe-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-recipe-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-recipe-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-recipe-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-recipe-generator/SKILL.md` and bilingual templates in `skills/ai-recipe-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cook a meal using only or mostly ingredients already in their fridge/pantry ("What can I make with...")"*
- *"Adapt a dish for dietary needs or allergies (keto, vegan, gluten-free, dairy-free, high-protein, low-sodium)"*
- *"Get estimated calories and protein/carb/fat macros per serving alongside a recipe"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
