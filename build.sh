#!/bin/sh
# Baut lumen-test.js: kleiner Lader, der die neueste core.js von GitHub holt (Updates ohne TV-Neustart)
# und sonst die eingebettete Kopie nutzt (z. B. wenn eine Seite Nachladen verbietet).
set -e
cd "$(dirname "$0")"
{
  echo "/* Lumen Test – automatisch erzeugt mit build.sh, bitte core.js bearbeiten */"
  echo "(function () {"
  echo "  if (window.__lumenBoot) return; window.__lumenBoot = true;"
  echo "  var embedded = function () {"
  cat core.js
  echo "  };"
  echo "  function fallback() { window.__lumenSrc = ''; embedded(); }"
  echo "  try {"
  echo "    var x = new XMLHttpRequest();"
  echo "    x.open('GET', 'https://raw.githubusercontent.com/horstmuettler/lumen/main/core.js?t=' + Date.now());"
  echo "    x.timeout = 3000;"
  echo "    x.onload = function () { if (x.status === 200) { try { window.__lumenSrc = '⟳ '; (0, eval)(x.responseText); return; } catch (e) {} } fallback(); };"
  echo "    x.onerror = x.ontimeout = fallback;"
  echo "    x.send();"
  echo "  } catch (e) { fallback(); }"
  echo "})();"
} > lumen-test.js
