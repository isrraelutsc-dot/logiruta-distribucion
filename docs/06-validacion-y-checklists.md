# 6. Validación de la aplicación móvil

## Proceso de revisión previo a la publicación
1. **Validación automática** en cada cambio (GitHub Actions): configuración, permisos, privacidad y secretos.
2. **Pruebas en dispositivos reales** en el canal de pilotos (Firebase o TestFlight) durante una semana.
3. **Revisión interna** con la lista de verificación de cada plataforma (abajo).
4. **Informe previo al lanzamiento** de Google Play (pruebas automáticas en dispositivos reales) y revisión de la tienda.
5. **Aprobación de una segunda persona** y despliegue escalonado en Cliente.

## Pruebas para asegurar compatibilidad y rendimiento
- **Compatibilidad**: gama baja, media y alta de Android (versión mínima y la más reciente) y de iPhone; diferentes tamaños de pantalla y orientación.
- **Rendimiento**: tiempo de arranque, consumo de batería con rastreo activo (crítico en Conductor), uso de datos móviles y de memoria.
- **Red**: sin conexión y con señal débil; Conductor debe guardar evidencias y subirlas al recuperar conexión.
- **Permisos**: probar aceptar, rechazar y revocar cada permiso; la app no debe fallar.
- **Seguridad**: comunicación cifrada, sin datos sensibles en registros, sin claves en el paquete.
- **Funcional**: flujos clave (Conductor: iniciar jornada, ruta, evidencia de entrega; Cliente: rastrear paquete, notificación, programar entrega).

## Checklist por plataforma

| Área | Google Play | App Store |
|---|---|---|
| Paquete | AAB firmado, `versionCode` mayor, nivel de API objetivo vigente, 64 bits | IPA firmado, `buildNumber` mayor, SDK de Xcode vigente |
| API y permisos | Permisos mínimos; declaración de ubicación en segundo plano solo si aplica | Cada permiso con texto de uso claro; solicitud progresiva de ubicación |
| Diseño adaptativo | Probado en distintas pantallas y modo oscuro | Probado en tamaños de iPhone vigentes; sin elementos cortados |
| Rendimiento | Sin cierres ni bloqueos (informe previo al lanzamiento) | Sin cierres; arranque rápido |
| Seguridad y privacidad | Formulario de seguridad de datos y política con URL | Etiquetas de privacidad y política con URL |
| Contenido | Clasificación IARC, sin contenido engañoso | Clasificación por edad; cumplir las guías de revisión |
| Acceso para revisión | Instrucciones y cuenta de prueba si hay inicio de sesión | Cuenta de demostración y notas para el revisor |

## Impacto de la validación en la calidad
Cada regla automática evita un rechazo o un incidente: la regla de ubicación impide una infracción de privacidad; la de secretos evita filtrar claves; las pruebas en dispositivos reales detectan consumo de batería antes de que lo viva un repartidor.
