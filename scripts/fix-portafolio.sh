
#!/usr/bin/env bash
# ============================================================
# fix-portafolio.sh
# Repara: exports de páginas CMS, hooks de móvil, lazy images,
# reduced-motion, persistencia localStorage.
# Uso: bash scripts/fix-portafolio.sh
# ============================================================
set -euo pipefail

SRC="src"
PAGES_DIR="$SRC/components/Dashboard/CMS/pages"
HOOKS_DIR="$SRC/hooks"

echo "==> 1) Verificando estructura..."
[ -d "$PAGES_DIR" ] || { echo "❌ No existe $PAGES_DIR"; exit 1; }
[ -f "$SRC/App.jsx" ] || { echo "❌ No existe $SRC/App.jsx"; exit 1; }

echo "==> 2) Reparando index.js y export default de páginas CMS..."
for page_dir in "$PAGES_DIR"/*/ ; do
  [ -d "$page_dir" ] || continue
  page_name="$(basename "$page_dir")"
  jsx_file="$page_dir${page_name}.jsx"
  idx_file="$page_dir/index.js"

  if [ ! -f "$jsx_file" ]; then
    echo "   ⚠️  Falta $jsx_file (saltando $page_name)"
    continue
  fi

  # 2.1 Asegurar 'export default X;' al final del .jsx
  if ! grep -qE "^\s*export\s+default\s+${page_name}\s*;?" "$jsx_file"; then
    echo "" >> "$jsx_file"
    echo "export default ${page_name};" >> "$jsx_file"
    echo "   ✅ Añadido export default en $jsx_file"
  else
    echo "   ✓  $jsx_file ya exporta default"
  fi

  # 2.2 Reescribir index.js con export nombrado correcto
  cat > "$idx_file" <<EOF
export { default as ${page_name} } from "./${page_name}";
export { default } from "./${page_name}";
EOF
  echo "   ✅ index.js reescrito en $page_dir"
done

echo "==> 3) Creando hook useIsMobile..."
mkdir -p "$HOOKS_DIR"
cat > "$HOOKS_DIR/useIsMobile.js" <<'EOF'
import { useEffect, useState } from "react";

export function useIsMobile(breakpoint = 768) {
  const get = () =>
    typeof window !== "undefined" && window.matchMedia(`(max-width: ${breakpoint}px)`).matches;

  const [isMobile, setIsMobile] = useState(get);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);

  return isMobile;
}
EOF
echo "   ✅ $HOOKS_DIR/useIsMobile.js"

echo "==> 4) Añadiendo loading=lazy + decoding=async a <img> sin lazy..."
# Solo añade si no tiene ya loading=
grep -rl --include="*.jsx" "<img " "$SRC" | while read -r f; do
  # Evita duplicar si ya tiene loading
  if grep -q 'loading=' "$f"; then
    echo "   ✓  $f ya tiene loading (saltando)"
    continue
  fi
  # Inserta loading="lazy" decoding="async" tras '<img'
  cp "$f" "$f.bak"
  perl -0pi -e 's/<img(\s)/<img loading="lazy" decoding="async"$1/g' "$f"
  echo "   ✅ $f (+loading=lazy, +decoding=async)  [backup: $f.bak]"
done

echo "==> 5) Añadiendo prefers-reduced-motion a index.css..."
INDEX_CSS="$SRC/index.css"
if [ -f "$INDEX_CSS" ]; then
  if ! grep -q "prefers-reduced-motion" "$INDEX_CSS"; then
    cat >> "$INDEX_CSS" <<'EOF'

/* ============================================================
   Accesibilidad + rendimiento gama baja
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
EOF
    echo "   ✅ $INDEX_CSS (+ prefers-reduced-motion)"
  else
    echo "   ✓  $INDEX_CSS ya tiene prefers-reduced-motion"
  fi
else
  echo "   ⚠️  No existe $INDEX_CSS"
fi

echo "==> 6) Parcheando App.jsx para persistencia localStorage..."
APP="$SRC/App.jsx"
cp "$APP" "$APP.bak"

# 6.1 Añadir imports si faltan
if ! grep -q "useIsMobile" "$APP"; then
  # Inserta import tras la primera línea de import
  perl -0pi -e 's/(import .*?;\n)/$1import { useIsMobile } from ".\/hooks\/useIsMobile";\n/' "$APP" || true
fi
if ! grep -q "useEffect" "$APP"; then
  perl -0pi -e 's/import \{([^}]*)\} from "react";/import {$1, useEffect } from "react";/' "$APP" || true
fi

# 6.2 Reemplazar useState(initialPortfolioState) por versión con localStorage
if grep -q "useState(initialPortfolioState)" "$APP"; then
  perl -0pi -e 's/useState\(initialPortfolioState\)/useState(() => {\n    try {\n      const saved = localStorage.getItem("portfolioData");\n      return saved ? JSON.parse(saved) : initialPortfolioState;\n    } catch {\n      return initialPortfolioState;\n    }\n  })/' "$APP"
  echo "   ✅ $APP (+ persistencia localStorage)"
else
  echo "   ℹ️  No encontré 'useState(initialPortfolioState)' en $APP — revísalo a mano"
fi

# 6.3 Insertar useEffect de persistencia antes del return principal
if ! grep -q 'localStorage.setItem("portfolioData"' "$APP"; then
  perl -0pi -e 's/(\n\s*return\s*\()/\n  useEffect(() => {\n    localStorage.setItem("portfolioData", JSON.stringify(portfolioData));\n  }, [portfolioData]);\n\n$1/' "$APP"
  echo "   ✅ $APP (+ useEffect persistencia)"
fi

echo "==> 7) Añadiendo hook useIsMobile en App.jsx (solo variable)..."
if ! grep -q "const isMobile = useIsMobile()" "$APP"; then
  perl -0pi -e 's/(const \[portfolioData[^\n]*\n)/$1  const isMobile = useIsMobile();\n/' "$APP" || true
  echo "   ✅ $APP (+ const isMobile = useIsMobile())"
fi

echo ""
echo "============================================================"
echo "✅ Script completado."
echo "Backups creados: *.bak junto a cada archivo modificado."
echo ""
echo "⚠️  PENDIENTE MANUAL (revisar estos archivos):"
echo "   - $APP  → condicionar <SplashCursor /> y <ElectricBorder /> con {!isMobile && ...}"
echo "   - $SRC/components/Dashboard/CMS/Dashboard.jsx → revisar imports de páginas"
echo ""
echo "Siguiente:"
echo "   1) npm run dev"
echo "   2) Revisa consola del navegador"
echo "   3) Edita App.jsx para condicionar efectos pesados en móvil"
echo "============================================================"