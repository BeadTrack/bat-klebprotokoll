# B.A.T. BetterAdhesiveTracking – Deployment Guide
## GitHub Pages (kostenlos, HTTPS, PWA-fähig)

---

## 📁 Diese Dateien hochladen

```
bat-klebprotokoll.html   ← Haupt-App
manifest.json            ← PWA-Manifest
sw.js                    ← Service Worker (Offline)
icon-192.png             ← App-Icon (Android)
icon-512.png             ← App-Icon (groß)
icon-maskable.png        ← App-Icon (adaptiv)
apple-touch-icon.png     ← App-Icon (iPhone)
```

---

## 🚀 Schritt-für-Schritt: GitHub Pages

### Schritt 1 – GitHub-Konto
1. → https://github.com → **Sign up** (kostenlos)
2. E-Mail bestätigen

### Schritt 2 – Repository erstellen
1. Oben rechts: **+** → **New repository**
2. Repository name: `bat-klebprotokoll`
3. ☑ **Public** auswählen
4. → **Create repository**

### Schritt 3 – Dateien hochladen
1. Im Repository: **Add file** → **Upload files**
2. Alle 8 Dateien hineinziehen
3. Unten: **Commit changes** → **Commit directly to main**

### Schritt 4 – GitHub Pages aktivieren
1. Repository → **Settings** (oben)
2. Links: **Pages**
3. Branch: **main** → Ordner: **/ (root)**
4. → **Save**

### Schritt 5 – Fertig! 🎉
Nach 1–2 Minuten erreichbar unter:
```
https://DEIN-GITHUB-NAME.github.io/bat-klebprotokoll/bat-klebprotokoll.html
```

---

## 📱 App auf iPhone installieren

1. URL in **Safari** öffnen (nicht Chrome!)
2. Unten: **Teilen-Symbol** (□↑)
3. → **„Zum Home-Bildschirm"**
4. Name: **B.A.T.** → **Hinzufügen**

✅ App startet jetzt im Vollbild ohne Safari-UI  
✅ Kamera funktioniert (HTTPS)  
✅ Funktioniert offline (Service Worker)  
✅ B.A.T. Logo auf dem Homescreen  

---

## 🤖 Android – App installieren

1. URL in **Chrome** öffnen
2. Oben rechts: **⋮** → **„App installieren"** oder **„Zum Startbildschirm"**
3. Alternativ: Banner erscheint automatisch nach erstem Besuch

---

## 🔄 Updates deployen

Neue Version der HTML-Datei hochladen:
1. Repository öffnen
2. `bat-klebprotokoll.html` anklicken
3. Stift-Symbol ✏️ → Inhalt ersetzen → **Commit changes**

Der Service Worker lädt das Update automatisch beim nächsten Start.

---

## 🔒 Sicherheit & Datenschutz

- Alle Protokolldaten bleiben **lokal auf dem Gerät**
- Keine Daten werden an GitHub oder andere Server gesendet
- PDFs werden lokal generiert und gespeichert
- Fotos verlassen das Gerät nicht

---

## 🛠 Technische Details

| Eigenschaft | Wert |
|---|---|
| Hosting | GitHub Pages (kostenlos) |
| HTTPS | Automatisch (Let's Encrypt) |
| Offline | Service Worker (Cache First) |
| Kamera | getUserMedia (HTTPS erforderlich) |
| Scanner | ZXing + BarcodeDetector API |
| PDF-Export | jsPDF (lokal generiert) |
| Kompatibilität | iOS 15+, Android 8+, Chrome/Safari |

---

## ❓ Häufige Probleme

**Kamera öffnet sich nicht**
→ App muss über HTTPS geöffnet werden (file:// funktioniert nicht)
→ Safari → Einstellungen → Datenschutz → Kamera → Erlauben

**App zeigt alte Version**
→ Safari: Einstellungen → Safari → Verlauf und Websitedaten löschen
→ App neu zum Homescreen hinzufügen

**PDF wird nicht gespeichert**
→ Safari fragt einmalig nach Download-Erlaubnis → Erlauben

**QR-Code wird nicht erkannt**
→ Ausreichend Licht sicherstellen
→ Code ganz in den orangenen Rahmen halten
→ Gerät ruhig halten

---

*B.A.T. BetterAdhesiveTracking – Digitales Klebprotokoll*  
*Version 1.2 · PWA-fähig · Offline-First*
