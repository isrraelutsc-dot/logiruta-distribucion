# 5. Gestión de cuentas de desarrollo

## Registro
| Plataforma | Registro | Costo | Beneficio |
|---|---|---|---|
| **Google Play Console** | Cuenta de **organización** con verificación de identidad y número D-U-N-S; correo corporativo | 25 USD, único | Publicar en Google Play, apps privadas para la empresa, informes y pruebas |
| **Apple Developer Program** | Cuenta de **organización** (número D-U-N-S, sitio web y facultades de quien firma por la empresa); autenticación en dos pasos | 99 USD al año | App Store, TestFlight, certificados, apps personalizadas con Apple Business Manager |
| **Apple Developer Enterprise Program** (solo si se justifica) | Organización con 100 o más empleados | 299 USD al año | Distribución interna sin tienda; Apple la restringe a empleados |
| **Firebase** | Proyecto de Google con la cuenta corporativa | Plan gratuito para App Distribution | Pilotos |

## Cómo evitar concentrar el control en una sola persona

1. **Cuentas a nombre de la empresa**, no de una persona, con correo de grupo (por ejemplo `desarrollo@logiruta.mx`), no personal.
2. **Al menos dos administradores** de cada consola, para que la salida de uno no bloquee a la empresa. En Apple, el titular legal de la cuenta (*Account Holder*) es único: se designa a un directivo, y el trabajo diario lo hacen administradores y gestores de app.
3. **Mínimo privilegio**: cada persona recibe solo el rol que necesita.
4. **Autenticación en dos pasos** obligatoria, con llaves físicas para los administradores.
5. **Credenciales de máquina separadas** de las de personas: la integración continua usa una cuenta de servicio de Google y una llave de la API de App Store Connect, no la sesión de un desarrollador.
6. **Aprobación de dos personas** para producción pública (entorno `produccion` de GitHub).
7. **Bóveda de secretos** con copia de la clave de carga, accesible a dos administradores, y revisión trimestral de accesos.

## Roles y permisos

| Rol | Google Play Console | App Store Connect | Quién lo ocupa |
|---|---|---|---|
| Titular / propietario | Propietario de la cuenta | Titular de la cuenta (*Account Holder*) | Dirección de TI (una persona, con respaldo) |
| Administrador | Administrador | Administrador | Líder técnico y su suplente |
| Publicación | Gestor de versiones (liberar a producción) | Gestor de apps (*App Manager*) | Líder de desarrollo, previa aprobación |
| Desarrollo | Acceso limitado a la app: pruebas internas y cerradas | Desarrollador (*Developer*): builds y TestFlight | Desarrolladores |
| Calidad | Testers de pruebas internas | Probadores de TestFlight | QA y repartidores piloto |
| Finanzas y marketing | Datos financieros / ficha de la tienda | Finanzas / Marketing | Administración y mercadotecnia |

Los nombres exactos de los roles pueden variar entre consolas y se confirman al configurar la cuenta.
