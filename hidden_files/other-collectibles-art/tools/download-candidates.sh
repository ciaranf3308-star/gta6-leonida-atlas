#!/usr/bin/env bash
# Download candidate pictures for the wider-collectibles lane.
# Sources: PowerPyx magazines / book-swap / tattoos guides, VicePulse
# community screenshots, space4games style-guide hero.
# Writes into hidden_files/other-collectibles-art/staged/ (gitignored).
# Run: bash hidden_files/other-collectibles-art/tools/download-candidates.sh
set -u
cd "$(dirname "$0")/.." || exit 1
STAGED="$PWD/staged"
mkdir -p "$STAGED"
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
ok=0; fail=0
dl() { # $1 url, $2 outfile
  if [ -s "$STAGED/$2" ]; then echo "skip (exists): $2"; return; fi
  if curl --fail --silent --show-error --retry 2 --retry-delay 20 --max-time 60 -A "$UA" -o "$STAGED/$2" "$1"; then
    echo "ok: $2"; ok=$((ok+1))
  else
    echo "FAIL: $2 <- $1"; rm -f "$STAGED/$2"; fail=$((fail+1))
  fi
  sleep 0.4
}
PP_MAG="https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location"
for n in 71 72 73 74 79 80 81 82 94 95 96 97 100 101 102 103 104 105 106 145 146 147 148 149 107 108 109 110 111 112 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 173 174 175 176 177 178 179 180 181 182 136 137 138 139 150 151 152 153 154 155 156 157 158 159 160 165 166 167 168 169 170 171 172; do
  dl "$PP_MAG-$n.jpg" "pp-mag-location-$n.jpg"
done
PP_SWAP="https://www.powerpyx.com/wp-content/uploads"
for n in 1 2 3 4 6 7; do for i in 1 2 3 4; do
  dl "$PP_SWAP/gta-6-book-swaps-guide-$n-$i.jpg" "pp-swap-guide-$n-$i.jpg"
done; done
for i in 1 2 3 4; do
  dl "$PP_SWAP/gta6-book-swap-location-$i.jpg" "pp-swap-location-$i.jpg"
done
PP_TAT="https://www.powerpyx.com/wp-content/uploads/gta-6-magazine-tattoos"
for n in 01 02 03 81 65 5 6 4 59 77 10 9 8 7 87 68 13 12 11 79 62 17 16 15 14 69 85 24 23 22 21 57 74 27 26 25 76 61 30 29 28 60 72 33 32 31 80 64 36 35 34 58 75 38 37 36-1 83 67 41 40 39 89 88 52 51 50 49 63 82 55 54 53 86 71; do
  dl "$PP_TAT-$n.jpg" "pp-tat-$n.jpg"
done
VP="https://vicepulse.games/images/leonida/gta6"
for id in magazine-053 magazine-083 magazine-034 magazine-080 magazine-082 magazine-085 magazine-089 magazine-110 magazine-111 magazine-062 magazine-047 magazine-051 magazine-044 magazine-042 magazine-031 comics-002; do
  dl "$VP-$id.webp" "vp-$id.webp"
done
# Probe: do vicepulse images exist for the generic-titled style/book-swap pins?
for id in style-magazine-001 style-magazine-002 style-magazine-003 style-magazine-004 style-magazine-005 style-magazine-006 style-magazine-007 book-swap-001 book-swap-002 book-swap-003 book-swap-004 book-swap-005 book-swap-006 book-swap-010; do
  dl "$VP-$id.webp" "vp-$id.webp"
done
dl "https://space4games.com/wp-content/uploads/GTA-6-Style-Magazin-WAiNK-Scan.jpg" "s4g-hero.jpg"
echo "DONE ok=$ok fail=$fail"
