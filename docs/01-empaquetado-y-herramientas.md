# 1. Tipo de empaquetado y herramientas

LogiRuta tiene dos apps con una sola base de código (`app.config.js` genera cada variante).

| App | Android | iOS |
|---|---|---|
| **LogiRuta Conductor** (interna) | **AAB** para Google Play como app privada de la organización; APK firmado solo para pilotos por Firebase App Distribution | **IPA** firmado, distribuido como app personalizada (Apple Business Manager) o, en piloto, por TestFlight |
| **LogiRuta Cliente** (pública) | **AAB** a Google Play (producción) | **IPA** a App Store |

## Descripción de los formatos

- **APK**: instalable completo y firmado; un solo archivo para todos los dispositivos. Sirve para pilotos y para instalación directa.
- **AAB**: paquete de publicación; Google Play genera de él el APK óptimo para cada dispositivo. Es obligatorio para apps nuevas en Google Play.
- **IPA**: paquete firmado de iOS que se sube a App Store Connect. Es el único formato de distribución en iOS.

## Justificación técnica

1. **AAB para ambas apps en Android.** Es el formato que exige la tienda y reduce la descarga; además, con Play App Signing la clave de firma la custodia Google, lo que importa a una empresa pequeña que no quiere depender de que una sola persona conserve un archivo.
2. **APK solo para pilotos** de Conductor: Firebase App Distribution lo entrega a un grupo cerrado sin pasar por la tienda, útil en las primeras semanas con pocos repartidores.
3. **IPA firmado con certificado de distribución** gestionado con Fastlane `match`, para que el certificado no viva en la laptop de una persona.
4. **Una base de código, dos apps**: reduce el trabajo de un equipo pequeño (una corrección de seguridad se aplica una vez) y permite que cada app tenga su propio identificador, permisos y versión.

## Herramientas para generar el paquete

| Herramienta | Uso |
|---|---|
| Android Studio y Gradle | Compilan y firman el AAB o el APK (`bundleRelease`, `assembleRelease`) |
| Xcode | Archiva y exporta el IPA (`xcodebuild archive` y `-exportArchive`), invocado por Fastlane `gym` |
| Fastlane | Automatiza compilar, firmar y subir (`gradle`, `gym`, `match`, `supply`, `pilot`, `deliver`) |
| Expo (`expo prebuild`) | Genera los proyectos nativos de Android e iOS desde `app.config.js` |
| GitHub Actions | Ejecuta todo en servidores (Ubuntu para Android, macOS para iOS) |
