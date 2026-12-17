#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-recipe-generator"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Cook a meal using only or mostly ingredients already in their fridge/pantry ('What can I make with...')"
  printf '%s\n' "2. Adapt a dish for dietary needs or allergies (keto, vegan, gluten-free, dairy-free, high-protein, low-sodium)"
  printf '%s\n' "3. Get estimated calories and protein/carb/fat macros per serving alongside a recipe"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
