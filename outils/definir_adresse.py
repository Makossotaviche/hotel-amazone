#!/usr/bin/env python3
"""Change l'adresse du site (sitemap, robots.txt, balises canonical et partage) dans tous les fichiers.

Utilisation, depuis le dossier du projet :
    python outils/definir_adresse.py https://www.mon-hotel.com
"""
import sys, pathlib

ANCIENNE = "https://hotel-amazone.makossotaviche.workers.dev"
if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Indiquez la nouvelle adresse, par exemple : python outils/definir_adresse.py https://www.mon-hotel.com")
nouvelle = sys.argv[1].rstrip("/")
racine = pathlib.Path(__file__).resolve().parent.parent
total = 0
for f in racine.rglob("*"):
    if f.suffix in (".html", ".xml", ".txt") and "outils" not in f.parts and f.name != "README.md":
        t = f.read_text(encoding="utf-8")
        if ANCIENNE in t:
            f.write_text(t.replace(ANCIENNE, nouvelle), encoding="utf-8"); total += 1
print(f"{total} fichier(s) mis à jour. Pensez à modifier ANCIENNE dans ce script pour la prochaine fois.")
