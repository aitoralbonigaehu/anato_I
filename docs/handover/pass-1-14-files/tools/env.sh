# Sourced by the others. T = your own temp folder (absolute, C:/...), PORT = the server (3007 = dev server).
: "${T:?set T to your own temp folder, e.g. C:/Users/aitor/AppData/Local/Temp/enbrio}"
K="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -W)"; R="$(cd "$K/../../../.." && pwd -W)"
export NODE_PATH=C:/Users/aitor/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules CHROME=C:/Users/aitor/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe
mkdir -p "$T"; cd "$R"
