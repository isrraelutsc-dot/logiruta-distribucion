# LogiRuta · distribución de dos apps

Estrategia y automatización de distribución para el caso LogiRuta (logística de última milla): **LogiRuta Conductor** (interna, solo repartidores empleados) y **LogiRuta Cliente** (pública, Android e iOS). Actividad **AVS.04.02.01 Plataformas y canales de distribución** · Programación de Aplicaciones Móviles · UTSC.

| | Conductor | Cliente |
|---|---|---|
| Paquete | AAB (Android) + IPA (iOS) | AAB (Android) + IPA (iOS) |
| Canal | Piloto: Firebase / TestFlight → app privada (Managed Google Play) y app personalizada (Apple Business Manager) | Prueba interna → cerrada → producción escalonada; TestFlight → App Store |
| Ubicación | Segundo plano durante la jornada (servicio en primer plano) | Solo al usar la app; **sin** segundo plano |
| Etiqueta de versión | `conductor-vX.Y.Z` | `cliente-vX.Y.Z` |

## Estructura
```
app.config.js                  Genera cada app (APP_VARIANT=conductor | cliente)
scripts/validar.mjs            Reglas de privacidad, permisos y secretos (se ejecuta en CI)
fastlane/                      Fastfile (carriles), Appfile, Matchfile, Pluginfile
.github/workflows/             distribucion.yml (validar, preparar, android, ios)
docs/                          01 a 06: empaquetado, plataformas y canales, CI/CD, requisitos y firmas, cuentas y roles, validación
store/                         Fichas y avisos de privacidad de cada app
```

## Comandos
```bash
npm ci
npm run config:conductor     # configuración resultante de la app interna
npm run config:cliente       # configuración resultante de la app pública
npm run validar              # reglas de las tiendas y de seguridad
```

## Qué es real y qué es simulación
- **Real y comprobable:** `app.config.js` genera las dos configuraciones; `npm run validar` ejecuta las reglas (permisos, privacidad, secretos); el flujo y Fastlane tienen sintaxis válida; todo corre en GitHub Actions.
- **Simulado:** compilar, firmar y publicar en las tiendas. Requiere cuentas de organización en Google Play y Apple Developer, certificados reales y los secretos configurados; los trabajos de publicación se omiten mientras no exista la variable `DISTRIBUCION_HABILITADA=true`. El procedimiento completo está en `docs/`.
- LogiRuta es una empresa del caso de estudio: dominios y correos de ejemplo.
