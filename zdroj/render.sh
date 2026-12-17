#!/bin/bash
# Vyrenderuje každou ikonu z svg/<k>.html do png/<k>.png (512 × 512) přes headless Chrome.
S="C:/Users/PC-Admin/AppData/Local/Temp/claude/s/132650690515/scratchpad/ikony"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
mkdir -p "$S/png"
for f in "$S"/svg/*.html; do
  k=$(basename "$f" .html)
  [ "$k" = "nahled" ] && continue
  "$CH" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=512,512 \
    --screenshot="$(cygpath -w "$S/png/$k.png")" "file:///$f" >/dev/null 2>&1
  echo "$k $(wc -c < "$S/png/$k.png")"
done
"$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=980,700 \
  --screenshot="$(cygpath -w "$S/nahled.png")" "file:///$S/svg/nahled.html" >/dev/null 2>&1
