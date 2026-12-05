// Validaciones previas a publicar, ejecutadas como código (en local y en GitHub Actions).
// Cada regla sale de una política de las tiendas o de una decisión de seguridad de LogiRuta.
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const configurar = (variante) => { process.env.APP_VARIANT = variante; delete require.cache[require.resolve("../app.config.js")]; return require("../app.config.js").expo; };

const resultados = [];
const regla = (nombre, ok, detalle = "") => { resultados.push({ nombre, ok }); console.log(`${ok ? "OK  " : "FALLA"}  ${nombre}${detalle ? " — " + detalle : ""}`); };

const c = configurar("conductor");
const u = configurar("cliente");

regla("Los identificadores de paquete son distintos", c.android.package !== u.android.package);
regla("Android e iOS usan el mismo identificador en cada app", c.android.package === c.ios.bundleIdentifier && u.android.package === u.ios.bundleIdentifier);
regla("Cliente NO pide ubicación en segundo plano (Android)", !u.android.permissions.includes("ACCESS_BACKGROUND_LOCATION"));
regla("Cliente NO declara modo de segundo plano de ubicación (iOS)", !(u.ios.infoPlist.UIBackgroundModes || []).includes("location"));
regla("Conductor declara servicio en primer plano de tipo ubicación (Android 14)", c.android.permissions.includes("FOREGROUND_SERVICE_LOCATION"));
regla("Conductor justifica la ubicación permanente en iOS", Boolean(c.ios.infoPlist.NSLocationAlwaysAndWhenInUseUsageDescription) && (c.ios.infoPlist.UIBackgroundModes || []).includes("location"));
for (const [nombre, app] of [["Conductor", c], ["Cliente", u]]) {
  const textos = Object.entries(app.ios.infoPlist).filter(([k]) => k.endsWith("UsageDescription"));
  regla(`${nombre}: todo permiso de iOS trae un texto de uso claro (≥ 30 caracteres)`, textos.length > 0 && textos.every(([, t]) => t.length >= 30));
}
regla("Cada app declara una versión y un versionCode inicial", [c, u].every((a) => a.version && a.android.versionCode >= 1));

// Ningún secreto en el repositorio
const prohibidos = [/BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/, /AIza[0-9A-Za-z_-]{35}/, /-----BEGIN CERTIFICATE-----/];
const extensionesBloqueadas = [".jks", ".keystore", ".p12", ".p8", ".mobileprovision"];
const raiz = fileURLToPath(new URL("..", import.meta.url));
const archivos = [];
const recorrer = (dir) => { for (const n of readdirSync(dir)) { if (["node_modules", ".git"].includes(n)) continue; const p = join(dir, n); statSync(p).isDirectory() ? recorrer(p) : archivos.push(p); } };
recorrer(raiz);
const mal = archivos.filter((p) => extensionesBloqueadas.some((e) => p.endsWith(e)) || (!p.endsWith("validar.mjs") && prohibidos.some((r) => { try { return r.test(readFileSync(p, "utf8")); } catch { return false; } })));
regla("No hay claves, certificados ni perfiles de firma en el repositorio", mal.length === 0, mal.join(", "));

// Documentación obligatoria de la publicación
const requeridos = ["store/cliente/politica-de-privacidad.md", "store/cliente/descripcion.md", "store/conductor/descripcion.md", "docs/06-validacion-y-checklists.md", "fastlane/Fastfile", ".github/workflows/distribucion.yml"];
for (const f of requeridos) regla(`Existe ${f}`, existsSync(join(raiz, f)));

const fallas = resultados.filter((r) => !r.ok).length;
console.log(`\n${resultados.length - fallas} de ${resultados.length} reglas cumplidas`);
process.exit(fallas ? 1 : 0);
