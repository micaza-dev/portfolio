#!/usr/bin/env bash
# Genera las imágenes que sirve la web a partir de los originales de design/.
#   design/screenshots/projects/<Carpeta>/<nombre>.png → public/images/projects/<Carpeta>/<nombre>-{800,1600}.webp
#   public/images/hero.jpg → public/images/miguel-{160,320}.webp (retrato de Sobre mí)
# Requiere ImageMagick 7 (magick). Uso: scripts/optimize-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=design/screenshots/projects
OUT=public/images/projects

find "$SRC" -type f \( -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" \) -print0 | while IFS= read -r -d "" file; do
    rel="${file#"$SRC"/}"
    dir="$OUT/$(dirname "$rel")"
    base="$(basename "${rel%.*}")"
    mkdir -p "$dir"
    for w in 800 1600; do
        target="$dir/$base-$w.webp"
        if [ ! -f "$target" ] || [ "$file" -nt "$target" ]; then
            magick "$file" -resize "${w}x>" -strip -quality 80 "$target"
            echo "  $target"
        fi
    done
done

for w in 160 320; do
    magick public/images/hero.jpg -resize "${w}x${w}^" -gravity center -extent "${w}x${w}" -strip -quality 82 "public/images/miguel-$w.webp"
done
echo "listo"
