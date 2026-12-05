# 2. Plataformas y canales de distribución

## Plataformas seleccionadas

| | Google Play | Apple App Store | Huawei AppGallery |
|---|---|---|---|
| Cuota | 25 USD, pago único | 99 USD al año (Apple Developer Program) | Registro sin costo |
| Programa empresarial | Apps privadas (Managed Google Play) sin costo extra | Apple Developer Enterprise Program: 299 USD al año, exige organización con 100 empleados o más; o apps personalizadas con Apple Business Manager | No aplica |
| Revisión | Automática y manual; de horas a pocos días (las cuentas nuevas suelen tardar más) | Manual; normalmente de uno a dos días | Manual; de pocos días |
| Políticas relevantes | Declaración de ubicación en segundo plano, seguridad de los datos, política de privacidad | Guías de revisión (privacidad, permisos de ubicación, etiquetas de privacidad), propósito claro de cada permiso | Política de privacidad y registro del paquete |
| Decisión | **Sí**: Android domina la base de repartidores y clientes | **Sí**: la app del cliente debe estar en iOS | **No en la primera fase**: se evalúa si los clientes lo piden |

Los costos y plazos de las tiendas cambian; se confirman en cada consola al registrarse.

## Canales de distribución

### Primarios (tiendas oficiales)
- **Google Play, canal de producción** y **App Store**: para LogiRuta Cliente.
- **Google Play privado (Managed Google Play)** y **app personalizada de Apple Business Manager**: para LogiRuta Conductor; la app no aparece en las búsquedas públicas y solo la ve la organización autorizada.

### Secundarios
| Canal | Para qué se usa | Ventajas | Desventajas |
|---|---|---|---|
| **TestFlight** | Pilotos de iOS | Hasta 10 000 testers; no requiere revisión completa en pruebas internas | Las compilaciones caducan a los 90 días; no es una distribución permanente |
| **Firebase App Distribution** | Pilotos de Android (APK/AAB) | Entrega por correo a grupos, notas de versión, muy rápido | Requiere invitar a cada tester; no es una distribución permanente |
| **Pruebas internas y cerradas de Google Play** | Validar el AAB en dispositivos reales | Mismo canal que producción, con testers acotados | Las cuentas personales nuevas deben cumplir un mínimo de testers antes de producción |
| **Enlace directo (APK)** | Emergencias | Inmediato | Sin actualizaciones automáticas; el usuario debe permitir orígenes desconocidos; se descarta como canal normal por seguridad |

## Estrategia según el público objetivo

| | LogiRuta Conductor | LogiRuta Cliente |
|---|---|---|
| Público | Repartidores empleados (decenas a cientos) | Usuarios finales (miles) |
| Visibilidad | Privada: no aparece en búsquedas | Pública, Android e iOS |
| Android | Firebase App Distribution en el piloto → app privada de la organización en Google Play | Prueba interna → cerrada → producción escalonada |
| iOS | TestFlight en el piloto → app personalizada (Apple Business Manager) | TestFlight → App Store con liberación manual |
| Control de acceso | Altas y bajas con el MDM o el directorio de la empresa: al salir un empleado, pierde la app | Sin restricción; cuenta de usuario en la app |
| Riesgo principal | Fuga de la app o de ubicaciones de empleados | Rechazo por privacidad de ubicación |

Se usan **estrategias distintas** porque los públicos, los riesgos y los requisitos de las tiendas son distintos: Conductor se trata como software corporativo y Cliente como producto de consumo.
