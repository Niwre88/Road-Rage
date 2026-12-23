# 3D-Modelle aus Blender

Die Modelle in `public/models/` werden mit Python-Skripten in Blender gebaut (keine Handarbeit in der Oberfläche).
Das Spiel braucht Blender nicht: Es lädt nur die fertigen `.glb`-Dateien. Fehlt eine Datei, nimmt es das alte, im Code erzeugte Modell.

| Skript | Ergebnis |
| --- | --- |
| `rider.py` | `rider.glb`: Fahrer mit Lederkombi, Helm, Skelett, dazu eine einfache Fassung für die Ferne |
| `bike.py sport`, `naked`, `super` | `bike-*.glb`: Motorräder, Lack als Maske (Farbe kommt aus dem Spiel), alle übrigen Teile über eine gemeinsame Farbtabelle |
| `car.py` | `cars.glb`: Limousine, Kleinwagen, Pick-up, Transporter, LKW und die Teile fürs Polizeiauto; Lack als Maske, Scheiben im grünen Kanal |
| `nature.py` | `nature.glb`: Bäume, Büsche, Kakteen, Felsen; die Blatttextur entsteht aus modellierten Zweigen, Blattdurchsichtigkeit steckt in der zweiten Textur |
| `house.py` | `gebaeude.glb`: Häuser, Scheune, Tankstelle, Straßenmöbel und Dachaufbauten |

## Neu bauen

```
python3.13 -m venv venv && ./venv/bin/pip install bpy numpy
git clone --depth 1 https://github.com/makehumancommunity/mpfb2
export MODEL_OUT=/tmp/roh        # unkomprimierte Dateien
MPFB=/pfad/zu/mpfb2 ./venv/bin/python tools/blender/rider.py            # Export
MPFB=/pfad/zu/mpfb2 ./venv/bin/python tools/blender/rider.py preview    # nur ein Vorschaubild
./venv/bin/python tools/blender/bike.py sport
./venv/bin/python tools/blender/car.py                   # etwa 2 Minuten; Vorschau: car.py preview van
./venv/bin/python tools/blender/nature.py                # Vorschau: nature.py preview oak fir
./venv/bin/python tools/blender/house.py                 # Vorschau: house.py preview tanke
node tools/blender/pack.mjs /tmp/roh      # verkleinert auf etwa ein Drittel und legt alles nach public/models
```

- `MODEL_OUT`: Zielordner (Standard `public/models`), `MODEL_WORK`: Ordner für Zwischenbilder
- `glbinfo.py datei.glb` zeigt Dreiecke, Bilder und Fehler im Skelett
- Vorschau im Spiel-Licht: `npm run dev`, dann `/tools/viewer.html?what=bike&view=q`

## Herkunft

Die Körperform des Fahrers stammt aus dem MakeHuman-Projekt (Grundkörper, Formen und Knochengewichte sind CC0 1.0, also frei).
Kombi, Helm, Stiefel, Handschuhe, Haltung und Texturen sind eigene Arbeit. Es gibt keine echten Marken.
