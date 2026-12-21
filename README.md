# Road Rage

## ▶ [Jetzt spielen: niwre88.github.io/Road-Rage](https://niwre88.github.io/Road-Rage/)

Motorrad-Kampfrennen im Browser – 3D-Grafik mit Three.js, läuft auf iPhone, Android und PC.

- 8 Fahrer pro Rennen, Schläge nach links/rechts
- Waffen: Knüppel, Kette, Baseballschläger, Eisenrohr, Brecheisen, Polizei-Schlagstock. Durch K.O. oder Entreißen erbeuten
- Gegenverkehr, Leitplanken, Polizei ab Level 2
- 5 Strecken (Grünland, Küste, Canyon, Waldpass, Abendroute) × 5 Level
- Preisgeld, Garage mit 6 Motorrädern, Reparaturen, Speicherstand im Browser
- Steuerung wird automatisch erkannt: Touch (Lenkfeld oder Neigen, Auto-Gas), Tastatur, Gamepad
- **Online-Rennen mit Freunden**: Raum erstellen, 4-stelligen Code oder Einladungslink teilen, bis zu 6 Personen, freie Plätze fahren KI-Gegner
- **Wetter & Tageszeit**: Sonne, Regen (nasse, spiegelnde Straße, Gischt, weniger Grip), Nebel, Nacht (Scheinwerfer, Straßenlaternen, Sterne, Mond) und Gewitter mit Blitzen – wählbar oder zufällig
- Lebendige Fahrer: legen sich in die Kurve, Knie raus, ducken sich bei Tempo, drehen den Kopf zum Gegner; Stürze mit Überschlag und Rutschen
- Ladebalken beim Streckenaufbau; schafft ein Gerät keine ~25 fps, wird die Grafik (bei „Auto“) fürs nächste Rennen eine Stufe reduziert
- Sound komplett synthetisch (WebAudio), keine externen Dateien

## Steuerung

| PC | Aktion |
|---|---|
| W oder Leertaste | Gas |
| S | Bremse |
| A / D | Lenken |
| ← / → | Schlag links / rechts |
| Y oder Z / X | Tritt links / rechts |
| Shift oder N | Nitro |
| C | Kamera (Verfolger / Cockpit) |
| P oder Esc | Pause |
| M | Ton an/aus |

Am Handy: links das Lenkfeld, rechts GAS, BREMSE und die beiden Faust-Tasten. Am besten im Querformat spielen.

## Online-Rennen

Verbindung direkt von Browser zu Browser (WebRTC über [PeerJS](https://peerjs.com/)). Zum Vermitteln dient der kostenlose öffentliche PeerJS-Server, ein Konto ist nicht nötig. Der Host rechnet die KI, den Verkehr, die Polizei und alle Treffer; jedes Gerät steuert seinen eigenen Fahrer selbst, damit es sich ohne Verzögerung fährt.

- Strenge Firmen-WLANs oder VPNs können Direktverbindungen blockieren – dann über mobile Daten probieren.
- Der Host sollte das Spiel im Vordergrund lassen; ein Tab im Hintergrund hält das Rennen für alle an.
- Lokal testen mit eigenem Vermittlungsserver: `npx peerjs --port 9000` und die Seite mit `?peerserver=127.0.0.1:9000` öffnen.

## Entwickeln

```bash
npm install
npm run dev      # Entwicklungsserver (im Netzwerk erreichbar, z. B. fürs Handy)
npm test         # Unit-Tests der Spiellogik
npm run build    # statische Seite in dist/
npm run smoke -- http://localhost:5173/ /tmp   # Browser-Test mit Screenshots (Playwright)
```

`dist/` ist eine rein statische Seite und kann auf jedem Webspace oder GitHub Pages liegen.
