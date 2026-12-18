# Road Rage v2 – Realistische Grafik, mehr Waffen, öffentlicher Link

## Anlass
Feedback zur v1: „Grafik geht deutlich besser, viel viel besser“, Waffen nicht gesehen (nur Faust), Link für Kollegen gewünscht.

## Entscheidungen des Nutzers
- **Grafikstil: realistisch** – wie ein modernes Rennspiel, nicht Low-Poly/Comic.
- **Waffen: mehr Waffen** – zusätzliche Waffentypen mit eigener Reichweite/Wucht, sichtbar in der Hand.
- **Link: GitHub Pages, Repo öffentlich.**

## Ziele
- Glatte, detaillierte Motorräder (Verkleidung, Felgen, Bremsscheiben, Gabel, Auspuff, Lackglanz) und Fahrer in Lederkombi mit Helm/Visier.
- Realistische Umgebung: Asphalt/Gras/Fels mit Detail- und Normal-Texturen, Gras am Straßenrand, Bäume mit Blattwerk, Wind.
- Atmosphärischer Himmel, Reflexionen aus der Umgebung, Nachbearbeitung (Bloom, Farbkorrektur, Vignette, Bewegungsunschärfe bei Tempo, Kantenglättung).
- Waffen: Knüppel, Kette, Baseballschläger, Eisenrohr, Brecheisen (+ Schlagstock der Polizei). Gegner sind häufiger bewaffnet; man kann Waffen beim Treffer entreißen.
- Weiterhin flüssig auf Handys: Qualitätsstufen (Gras, Effekte, Schatten werden auf Handys reduziert).

## Nicht-Ziele
- Fremde 3D-Modelle oder Texturen (alles prozedural erzeugt, keine Lizenzfragen).
- Kopie eines bestehenden Spiels.

## Ansätze (Grafik)
1. **Prozedural, aber hochwertig (gewählt)** – geglättete Loft-Geometrie, generierte Texturen mit Normal-Maps, Nachbearbeitung. Keine Downloads nötig, läuft überall.
2. Fertige 3D-Modelle/Fototexturen (CC0) – realistischer pro Objekt, aber aus dieser Umgebung nicht ladbar und große Downloads fürs Handy.

## Veröffentlichung
GitHub Pages aus dem Branch `claude/trusting-clarke-i7i2oy`, Ordner `/docs`, mit fertig gebauter Seite (Three.js lokal mitgeliefert, kein CDN). Repo wird öffentlich. Nach einem Merge nach `main` kann die Quelle auf `main` umgestellt werden.
