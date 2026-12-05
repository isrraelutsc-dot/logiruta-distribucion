# 4. Requisitos de publicación, privacidad y firmas

## Documentación requerida

| Elemento | Conductor | Cliente |
|---|---|---|
| Descripción | `store/conductor/descripcion.md` (uso interno) | `store/cliente/descripcion.md` |
| Capturas de pantalla | De teléfono; para la app privada basta con las requeridas por la consola | Teléfono (mínimo 2 en Google Play; iOS por tamaño de pantalla) |
| Ícono y gráfico | 512 × 512 (Play) y 1024 × 1024 (iOS) | Ídem |
| Política de privacidad | Aviso de privacidad para empleados | `store/cliente/politica-de-privacidad.md`, con URL pública |
| Clasificación por edad | Cuestionario IARC (Play) y clasificación de Apple | Ídem |
| Seguridad de los datos / etiquetas de privacidad | Ubicación (precisa, siempre), fotos | Ubicación aproximada (solo al usar), identificadores de pedido |

## Certificados y firmas digitales

| Plataforma | Qué se firma | Cómo se administra |
|---|---|---|
| **Android** | AAB/APK con una **clave de carga** (*upload key*); Google Play re-firma con la **clave de la app** (Play App Signing) | La clave de carga vive como secreto cifrado en GitHub (`KEYSTORE_B64`) y en una bóveda de la empresa con copia; si se pierde, Google permite restablecerla |
| **iOS** | IPA con un **certificado de distribución** y un **perfil de aprovisionamiento** | Fastlane `match` los guarda cifrados en un repositorio privado; el equipo no los comparte por correo ni los crea cada quien |
| **Cuentas de servicio** | Subir builds sin usar cuentas personales | Cuenta de servicio de Google Play y llave de la API de App Store Connect (`.p8`), ambas con rol limitado y en secretos |

## Ubicación en segundo plano y privacidad

Principio: **pedir lo mínimo**. La app pública (Cliente) solo necesita la ubicación mientras está abierta para sugerir una dirección; por eso **no** se solicita segundo plano. El segundo plano queda limitado a Conductor, donde es necesario para el seguimiento de rutas.

### LogiRuta Cliente (pública)
- Android: solo `ACCESS_COARSE_LOCATION`; sin `ACCESS_BACKGROUND_LOCATION`.
- iOS: solo `NSLocationWhenInUseUsageDescription`; sin modo de fondo de ubicación.
- Si en el futuro necesitara segundo plano (por ejemplo, avisar "tu repartidor está cerca"), tendría que cumplir:
  - **Google Play**: formulario de declaración de ubicación en segundo plano, **aviso destacado dentro de la app antes de pedir el permiso**, video de demostración y justificación de que la función es esencial.
  - **App Store**: texto de uso claro (`NSLocationAlwaysAndWhenInUseUsageDescription`), solicitud progresiva (primero "al usar" y después "siempre") y etiquetas de privacidad que declaren la ubicación.
  - **Normativa mexicana**: aviso de privacidad conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares: finalidades, consentimiento y derechos de acceso, rectificación, cancelación y oposición.

### LogiRuta Conductor (interna)
- Android: `ACCESS_BACKGROUND_LOCATION` junto con un **servicio en primer plano de tipo ubicación** (`FOREGROUND_SERVICE_LOCATION`), que muestra una notificación permanente mientras se rastrea.
- iOS: `UIBackgroundModes = location` y texto de uso que explica que se comparte la ubicación durante la jornada.
- **Solo durante la jornada**: el rastreo se enciende al iniciar el turno y se apaga al terminar; no hay rastreo fuera del horario laboral.
- Aviso de privacidad para empleados y acuerdo de uso de la app; se informa qué se recolecta, con qué fin y por cuánto tiempo.

## Validación de contenido y normativas
- **Accesibilidad**: etiquetas de accesibilidad en controles, contraste suficiente, tamaños de texto dinámicos y áreas táctiles mínimas.
- **Protección de datos**: datos en tránsito cifrados (HTTPS), minimización y plazo de retención de ubicaciones, borrado a petición.
- **Uso de permisos**: cada permiso con un propósito demostrable; `scripts/validar.mjs` impide publicar si la app pública pide ubicación en segundo plano.
