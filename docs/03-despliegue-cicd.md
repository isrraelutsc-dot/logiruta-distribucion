# 3. Herramientas de despliegue y automatización

## Herramientas
- **GitHub Actions**: orquestador. Un flujo (`.github/workflows/distribucion.yml`) con cuatro trabajos: `validar`, `preparar`, `android` e `ios`.
- **Fastlane**: carriles (`lane`) para compilar, firmar y subir. Android: `build`, `beta`, `internal`, `produccion`. iOS: `certificados`, `build`, `beta`, `release`.
- **Fastlane `match`**: guarda certificados y perfiles de iOS cifrados en un repositorio privado.
- **Firebase App Distribution** y **TestFlight**: pilotos.

## Proceso de automatización

1. Un cambio llega por *pull request*: corre **validar** (config de las dos apps, reglas de privacidad y permisos, ausencia de secretos, sintaxis de Fastlane y del flujo).
2. Se une a `main` solo si todo pasa.
3. Para publicar se crea una **etiqueta por app**: `conductor-v1.2.0` o `cliente-v1.2.0`. Cada app se versiona por separado.
4. `preparar` lee la etiqueta e identifica la app.
5. `android` (Ubuntu) restaura la clave de carga desde un secreto, genera el AAB con Gradle y lo sube a la prueba interna de Google Play.
6. `ios` (macOS) descarga los certificados con `match`, genera el IPA con `gym` y lo sube a TestFlight.
7. Para **Cliente**, el entorno `produccion` exige **aprobación manual** de otra persona antes de continuar; después se promociona a producción con despliegue escalonado (20 %).
8. Para **Conductor**, el entorno `interno` publica solo en canales privados; el carril `produccion` se niega a ejecutarse para Conductor.

Los trabajos de publicación solo corren si el repositorio tiene la variable `DISTRIBUCION_HABILITADA=true`, que se activa cuando existan las cuentas de las tiendas.

## Seguridad y control de versiones

- **Secretos** (claves, contraseñas, tokens) solo en *GitHub Secrets*, por entorno; nunca en el código. `.gitignore` bloquea `*.jks`, `*.p12`, `*.p8` y `.env*`; `scripts/validar.mjs` falla si encuentra una clave en el repositorio.
- **Mínimo privilegio**: las llaves de CI son una cuenta de servicio de Google Play y una llave de la API de App Store Connect con rol limitado, no la cuenta de una persona.
- **Aprobación manual** para producción pública.
- **Versionado semántico** por app; `versionCode` (Android) y `buildNumber` (iOS) crecen en cada envío.
- **Trazabilidad**: cada paquete sale de una etiqueta, que apunta a un commit con validaciones en verde.
- **Ramas protegidas**: `main` exige *pull request* y validación en verde.
