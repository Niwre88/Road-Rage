# Road Rage – Design

## Absicht
Ein eigenes Motorrad-Kampfrennspiel im Browser, das das Spielgefühl der 90er-Jahre-Motorrad-Prügelrennen
(Vorbild: Bildschirmaufnahme des Nutzers) zurückbringt – mit deutlich modernerer Grafik.
Keine Kopie eines bestehenden Spiels: eigener Name („Road Rage“), eigene Fahrer, Strecken, Bikes, Optik, Sounds.

## Ziele
- Läuft ohne Installation im Browser auf iPhone (Safari/Chrome), Android (Chrome) und PC.
- Erkennt das Gerät automatisch: Touch-Steuerung auf Handy/Tablet, Tastatur (und Gamepad) am PC.
- Echte 3D-Grafik (Three.js): hügelige, kurvige Landstraßen, Bäume, Zäune, Häuser, Himmel, Licht, Schatten, Nebel.
- Kern-Gameplay: Rennen gegen 7 KI-Fahrer, Schlagen links/rechts, Knüppel erbeuten, Gegenverkehr, Polizei, Stürze.
- Spielablauf: 5 Strecken × 5 Level, Preisgeld für Platz 1–3, Shop mit Bikes, Reparatur, Speicherstand im Browser.
- Synthetischer Sound (WebAudio): Motor, Schläge, Crashes, Sirene, Hupe.

## Nicht-Ziele
- Online-Mehrspieler, Bestenlisten auf einem Server.
- Original-Assets, -Namen oder -Musik eines bestehenden Spiels.

## Anti-Ziele (wäre ein Fehlschlag)
- Ruckelt auf aktuellen Handys (Ziel: flüssig ~60 fps auf iPhone der letzten Jahre).
- Touch-Steuerung, die man nicht blind bedienen kann.
- Grafik, die billiger wirkt als das Vorbild.

## Randbedingungen
- Reines statisches Web (HTML/JS), kein Server nötig. Build mit Vite, Bibliothek Three.js.
- iOS: kein echtes Vollbild für Webseiten → Querformat-Hinweis + „Zum Home-Bildschirm“-Unterstützung (Web-App-Manifest).
- Audio erst nach erster Berührung/Taste (Browser-Regel).

## Ansätze
1. **Three.js, echtes 3D (gewählt)** – beste Grafik, Licht/Schatten, flexible Kamera. Höherer Aufwand, auf Handys
   Leistung über automatische Qualitätsstufen steuern.
2. Pseudo-3D-Canvas (Segment-Rendering wie damals) – sehr schnell, aber „Grafik noch besser“ kaum erreichbar.
3. Game-Engine-Export (Unity/Godot Web) – großer Download, schlechter auf iPhone, schwer in der Cloud zu bauen.

## Aufbau (Entscheidungen)
- **Streckenmodell:** Mittellinie aus Kurven- und Höhenabschnitten, alle Objekte in Streckenkoordinaten
  (`s` = Weg entlang der Strecke, `x` = Seitenversatz). Daraus 3D-Positionen. Das macht Fahrphysik, KI und
  Kollisionen einfach und stabil.
- **Straße:** 4 Spuren mit gelber Doppel-Mittellinie, Gegenverkehr links, gleiche Richtung rechts. Bankette, Leitplanken.
- **Ansicht:** Verfolgerkamera hinter dem Bike (Standard) und Cockpit-Ansicht; unten Armaturenbrett mit Tacho,
  Drehzahlmesser, Gang, Platz, eigener und gegnerischer Energiebalken.
- **Steuerung PC:** Pfeiltasten/WASD fahren, A/D bzw. Q/E… (siehe Hilfe im Spiel): Schlag links/rechts, C Kamera, P/Esc Pause.
  Gamepad wird unterstützt.
- **Steuerung Touch:** links Lenk-Tasten (Daumen), rechts Gas/Bremse, darüber Schlag links/rechts.
- **Stürze:** Fahrer fliegt ab, Bike rutscht; nach kurzer Zeit Wiedereinstieg. Bike-Schaden sinkt; bei 0 Totalschaden.
- **Polizei:** ab Level 2 Polizeimotorräder; wer gestoppt/abgeworfen wird während die Polizei in der Nähe ist, wird verhaftet (Strafe).
- **Fortschritt:** Level steigt, wenn alle 5 Strecken des Levels mit Platz 1–3 abgeschlossen sind. Speicher in `localStorage`.
- **Qualität:** automatische Stufe (Handy niedriger), dynamische Auflösung bei niedriger Bildrate.

## Dem Bauenden überlassen
Konkrete Zahlenwerte (Geschwindigkeiten, Preise, KI-Stärke), Modell-Details der Bikes/Autos, Farbpaletten der Strecken.
