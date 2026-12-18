# Road Rage

Motorrad-Kampfrennen im Browser – 3D-Grafik mit Three.js, läuft auf iPhone, Android und PC.

- 8 Fahrer pro Rennen, Schläge nach links/rechts
- Waffen: Knüppel, Kette, Baseballschläger, Eisenrohr, Brecheisen, Polizei-Schlagstock. Durch K.O. oder Entreißen erbeuten
- Gegenverkehr, Leitplanken, Polizei ab Level 2
- 5 Strecken (Grünland, Küste, Canyon, Waldpass, Abendroute) × 5 Level
- Preisgeld, Garage mit 6 Motorrädern, Reparaturen, Speicherstand im Browser
- Steuerung wird automatisch erkannt: Touch (Lenkfeld oder Neigen, Auto-Gas), Tastatur, Gamepad
- Sound komplett synthetisch (WebAudio), keine externen Dateien

## Steuerung

| PC | Aktion |
|---|---|
| ↑ / ↓ | Gas / Bremse |
| ← / → | Lenken |
| A oder Q / D oder E | Schlag links / rechts |
| C | Kamera (Verfolger / Cockpit) |
| P oder Esc | Pause |
| M | Ton an/aus |

Am Handy: links das Lenkfeld, rechts GAS, BREMSE und die beiden Faust-Tasten. Am besten im Querformat spielen.

## Entwickeln

```bash
npm install
npm run dev      # Entwicklungsserver (im Netzwerk erreichbar, z. B. fürs Handy)
npm test         # Unit-Tests der Spiellogik
npm run build    # statische Seite in dist/
npm run smoke -- http://localhost:5173/ /tmp   # Browser-Test mit Screenshots (Playwright)
```

`dist/` ist eine rein statische Seite und kann auf jedem Webspace oder GitHub Pages liegen.
