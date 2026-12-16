# Schlummer – Einrichtung

## 1. Online stellen
1. Neues GitHub-Repository anlegen, z. B. `schlummer`.
2. Den **ganzen Inhalt** des ZIPs hochladen, also auch den Ordner `netlify/` und die Dateien `package.json` und `netlify.toml`. Diese Anleitung muss nicht mit.
3. In Netlify: «Add new site» → «Import from GitHub» → Repository wählen → Deploy. Bei den Build-Einstellungen nichts ändern.
4. Die Netlify-Adresse auf dem iPhone in Safari öffnen → Teilen → «Zum Home-Bildschirm».

Der Datenabgleich läuft über Netlify selbst (Netlify Blobs). Du brauchst kein weiteres Konto, keine Datenbank und keine Schlüssel. Im Gratis-Tarif ist das enthalten.

## 2. Zweites iPhone verbinden
1. Auf deinem iPhone: Zahnrad → «Code teilen» → per iMessage an deine Frau schicken.
2. Sie installiert die App ebenfalls (Safari → Home-Bildschirm), öffnet das Zahnrad, fügt den Code ein → «Code übernehmen».
3. Danach gleichen die beiden iPhones alle 30 Sekunden und beim Öffnen der App ab. Name, Geburtsdatum und Schlafenszeit werden mit übertragen.

Der Code wirkt wie ein Passwort: Wer ihn hat, sieht eure Schlafzeiten. Gib ihn also nicht weiter.

## Updates
Geänderte Dateien auf GitHub hochladen und in `sw.js` die Zeile `schlummer-v4` auf `v5` usw. erhöhen.

## Bedienung
- Grosser Knopf: Einschlafen / Aufwachen. Tagsüber gilt es als Nickerchen, ab ca. 1,5 h vor der Wunsch-Schlafenszeit als Nacht. Mit dem Chip oben rechts kannst du umstellen.
- Nächtliches Aufwachen einfach erfassen. Unterbrechungen unter 3 h zählen zur selben Nacht.
- Auf einen Eintrag tippen, um ihn zu bearbeiten oder zu löschen.
- Der Punkt am Zahnrad zeigt den Abgleich: grün = ok, orange = läuft, rot = Fehler (Details im Zahnrad).
