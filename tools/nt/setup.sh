#!/usr/bin/env bash
# One-time setup for the NT revision tools (run after tools/deep/setup.sh). Clones, pinned, into <repo>/.gk (git-ignored):
#   creeds      NonlinearFruit/Creeds.json   (public-domain texts: Westminster Standards 1647, Heidelberg, Belgic, Dort, Second Helvetic)
#   sblgnt-app  LogosBible/SBLGNT            (SBLGNT text + apparatus comparing WH, Treg, NA28, NIV, RP)
#   lxx         eliranwong/LXX-Rahlfs-1935   (Rahlfs LXX text with versification)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; GK="$ROOT/.gk"; mkdir -p "$GK"; cd "$GK"
pin() { [ -d "$2" ] || { git clone --quiet "$1" "$2"; git -C "$2" checkout --quiet "$3"; }; }
pin https://github.com/NonlinearFruit/Creeds.json.git creeds 2ae21a4c5387ecc91f474c9d3d67c826d2a6b9d5
pin https://github.com/LogosBible/SBLGNT.git sblgnt-app 1c804c41b98a92f4d3be04260d2e03e4cf7654fc
pin https://github.com/eliranwong/LXX-Rahlfs-1935.git lxx 21f5a75ca4369dc88f355f07716db901c05755f4
echo "OK. NT tools ready in $GK"
