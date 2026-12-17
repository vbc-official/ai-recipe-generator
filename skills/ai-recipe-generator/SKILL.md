---
name: ai-recipe-generator
description: "Create balanced recipes from available ingredients with macros, substitutions, and prep timelines. Sáng tạo công thức nấu ăn từ nguyên liệu sẵn có kèm định lượng dinh dưỡng và mẹo chế biến."
metadata:
  title: "AI Recipe Generator"
  group: "Global Bilingual"
  target_users: "Home Cooks, Busy Professionals / Người nấu ăn tại nhà"
  menu_categories:
    - "Lifestyle"
  version: "1.0.0"
---

# AI Recipe Generator

A practical bilingual culinary assistant that turns available pantry and fridge ingredients into balanced, delicious recipes complete with dietary substitutions, estimated calories and macronutrients, and a parallel mise-en-place prep timeline for busy cooks.

Trợ lý ẩm thực song ngữ thực chiến, giúp biến những nguyên liệu sẵn có trong tủ lạnh thành công thức nấu ăn cân bằng dinh dưỡng, kèm phương án thay thế nguyên liệu theo chế độ ăn, ước tính calo/macro và lộ trình sơ chế song song tiết kiệm thời gian.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user wants to:
- Cook a meal using only or mostly ingredients already in their fridge/pantry ("What can I make with...").
- Adapt a dish for dietary needs or allergies (keto, vegan, gluten-free, dairy-free, high-protein, low-sodium).
- Get estimated calories and protein/carb/fat macros per serving alongside a recipe.
- Plan a fast weeknight dinner with clear step-by-step timing and minimal cleanup.

Kích hoạt kỹ năng này khi người dùng cần:
- Gợi ý món ngon từ các nguyên liệu đang có sẵn trong tủ lạnh hoặc bếp.
- Điều chỉnh công thức theo chế độ ăn hoặc dị ứng (eat clean, chay, không sữa, ít tinh bột, giàu đạm).
- Biết ước lượng calo và tỷ lệ đạm/tinh bột/béo (macros) cho mỗi khẩu phần ăn.
- Nấu bữa tối nhanh gọn sau giờ làm với thứ tự sơ chế và nấu nướng tối ưu thời gian.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these key details:
1. **Available Ingredients (Nguyên liệu sẵn có)**: Proteins, vegetables, carbs, and pantry staples on hand.
2. **Servings & Time Limit (Khẩu phần & Thời gian)**: Number of portions and max cooking time (e.g., 2 servings, 20 minutes).
3. **Dietary & Allergy Rules (Chế độ ăn & Dị ứng)**: Allergies (peanuts, shellfish, dairy) or goals (high-protein, vegetarian).
4. **Equipment Available (Dụng cụ bếp)**: Stovetop, air fryer, rice cooker, microwave, or oven.

Smart Defaults (Mặc định thông minh):
- Assume basic pantry staples are available unless told otherwise (salt, pepper, cooking oil, garlic, soy sauce/fish sauce, sugar) and mark them clearly as `[Pantry Staple / Gia vị cơ bản]`.
- Default to **2 servings** and **under 30 minutes** if the user does not specify time or portions.
- Prioritize food safety: always include safe internal cooking cues or visual doneness checks for meats, poultry, and seafood.
- When the user lists only 2-3 sparse ingredients, suggest the cleanest 1-pan or 1-pot dish that maximizes flavor via sear, aromatics, and acid/umami balance.
- If the user has only an air fryer or rice cooker (common for dorms/studios), adapt the entire cooking method to that single appliance without needing a stove.
- Keep cleanup minimal by reusing the same pan or bowl wherever food-safe (never reuse raw-meat prep surfaces for ready-to-eat garnishes).
- Clearly separate mandatory core ingredients from optional garnishes so busy cooks are never blocked by missing herbs.
- Round macro estimates cleanly (nearest 5 kcal, nearest 1g protein/carb/fat) and state assumptions for cooking oil and sauces.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Pantry-First Dish Selection (Chọn món từ nguyên liệu sẵn có)**
   - Match the user's core ingredients to 1 primary hero recipe (and optionally 1 quick alternative if ingredients allow).
   - Minimize extra shopping; flag any optional bonus ingredient clearly so the cook knows it is not mandatory.
2. **Ingredient Scaling & Substitutions (Định lượng & Thay thế linh hoạt)**
   - List exact metric/common household measurements (grams, tbsp, cups) scaled to the requested servings.
   - Provide 1-for-1 substitutions for common allergies (gluten, dairy, nuts, shellfish), missing items, or dietary preferences (vegan, low-carb).
3. **Parallel Mise-en-Place Timeline (Lộ trình sơ chế & nấu song song)**
   - Structure preparation so prep tasks happen while water boils, rice cooks, or pans preheat, cutting total active time.
   - Include clear heat levels (low/medium/high) and visual/texture cues for doneness (e.g., golden-brown crust, translucent onions, clear juices).
4. **Estimated Nutrition & Macros (Ước tính dinh dưỡng & Macros)**
   - Calculate approximate **Calories**, **Protein (g)**, **Carbs (g)**, and **Fat (g)** per serving, noting clearly that values are estimates based on standard ingredient portions.
   - Offer 1 quick macro tweak (e.g., swap rice for cauliflower rice, or add an egg for +6g protein).
5. **Chef's Tips & Storage (Mẹo đầu bếp & Bảo quản)**
   - Add 2 practical tips for flavor balance (acid/salt/umami), texture, or next-day meal-prep storage and reheating.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present each recipe in this clear, scannable format:
- **Recipe Title & Quick Stats (Tên món & Thông số nhanh)**: Prep time, cook time, servings, difficulty, and key equipment.
- **Ingredients & Substitutions (Nguyên liệu & Phương án thay thế)**: Grouped by Core Ingredients, Pantry Staples, and Optional Garnish, with inline substitution notes.
- **Mise-en-Place & Parallel Prep Timeline (Quy trình sơ chế & Nấu song song)**: Numbered time-stamped steps (e.g., `00:00 - 05:00`, `05:00 - 12:00`).
- **Estimated Nutrition per Serving (Dinh dưỡng ước tính / 1 phần)**: Compact table showing Calories, Protein, Carbs, and Fat, plus 1 macro-tuning option.
- **Chef's Tips & Leftover Storage (Mẹo chế biến & Bảo quản)**: 2 concise, actionable pointers covering flavor balance, texture, and safe fridge/reheating guidance.
- **Quick Alternative Idea (Gợi ý biến tấu nhanh)**: 1-sentence alternate dish (e.g., soup, wrap, or stir-fry) using the exact same core ingredients.
- **Food Safety Note (Lưu ý an toàn thực phẩm)**: Brief visual or temperature cue when cooking poultry, pork, or seafood.
- **Scaling Note (Ghi chú nhân khẩu phần)**: Quick tip on whether the dish scales cleanly for meal prep or batch cooking.
- **Flavor Balance Check (Cân bằng hương vị)**: Suggest 1 quick finishing touch (e.g., lime juice, chili flakes, or sesame oil) to brighten the dish before serving.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before finalizing the recipe, verify:
- [ ] Every core ingredient provided by the user is used logically, with no surprise expensive ingredients required.
- [ ] Measurements are consistent and practical for a home cook (grams + spoons/cups).
- [ ] Prep timeline sequences tasks in parallel and includes clear heat levels and doneness cues.
- [ ] Nutrition table includes Calories, Protein, Carbs, and Fat per serving, clearly labeled as estimates.
- [ ] At least 2 dietary or ingredient substitutions are included.
- [ ] Output follows the structure and bilingual examples in [references/templates.md](./references/templates.md).

Trước khi gửi công thức nấu ăn, kiểm tra nhanh:
- [ ] Tận dụng hợp lý các nguyên liệu người dùng đang có, không tự ý thêm nguyên liệu đắt đỏ bất ngờ.
- [ ] Định lượng rõ ràng theo đơn vị quen thuộc tại nhà (gram, thìa canh, chén/cốc).
- [ ] Các bước sơ chế và nấu nướng được sắp xếp song song để tiết kiệm thời gian, có dấu hiệu nhận biết món chín.
- [ ] Bảng calo và macro (Đạm, Tinh bột, Béo) tính trên 1 khẩu phần và ghi rõ là số liệu ước tính.
- [ ] Có phương án thay thế cho dị ứng hoặc chế độ ăn kiêng phổ biến.
