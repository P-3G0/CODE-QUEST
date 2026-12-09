# Build Android di CODE-QUEST

## Pacchetto di test

La pipeline genera un APK Android di debug tramite Capacitor e Gradle.

- Application ID: `it.codequest.app`
- Nome visualizzato: `CODE-QUEST`
- Sorgente web: `dist/`
- Output: `android/app/build/outputs/apk/debug/app-debug.apk`

L'APK debug è firmato automaticamente con la chiave debug generata da Android Gradle Plugin. È installabile per prove su dispositivi Android, ma non è una release firmata per la pubblicazione su Google Play.

## Pipeline

Il job Android viene eseguito solo dopo il superamento dei test web:
1. installa dipendenze Node e Android SDK;
2. compila la PWA;
3. genera il progetto Android con Capacitor;
4. sincronizza gli asset web;
5. compila l'APK debug;
6. carica l'APK come artifact GitHub Actions.

Il progetto nativo viene generato durante la pipeline per mantenere il repository focalizzato sul codice web e rendere ripetibile la prima build Android. Se in futuro serviranno plugin o personalizzazioni native persistenti, il progetto `android/` potrà essere versionato nel repository.
