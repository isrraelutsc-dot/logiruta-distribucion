// Una sola base de código genera las dos apps de LogiRuta. La variante se elige con APP_VARIANT.
//   APP_VARIANT=conductor npx expo config   ->  app interna para repartidores empleados
//   APP_VARIANT=cliente   npx expo config   ->  app pública para usuarios finales
const variantes = {
  conductor: {
    name: "LogiRuta Conductor",
    slug: "logiruta-conductor",
    id: "mx.logiruta.conductor",
    // Uso interno: ubicación en tiempo real durante la jornada, cámara para evidencias de entrega.
    androidPermissions: [
      "ACCESS_FINE_LOCATION",
      "ACCESS_BACKGROUND_LOCATION",
      "FOREGROUND_SERVICE",
      "FOREGROUND_SERVICE_LOCATION",
      "CAMERA",
      "POST_NOTIFICATIONS",
    ],
    infoPlist: {
      NSLocationWhenInUseUsageDescription: "LogiRuta Conductor usa tu ubicación para mostrarte la ruta de entregas.",
      NSLocationAlwaysAndWhenInUseUsageDescription:
        "Durante tu jornada la app comparte tu ubicación con la central para asignar y dar seguimiento a tus entregas, incluso con la pantalla apagada.",
      NSCameraUsageDescription: "La cámara se usa para tomar la foto de evidencia de cada entrega.",
      UIBackgroundModes: ["location"],
    },
  },
  cliente: {
    name: "LogiRuta",
    slug: "logiruta",
    id: "mx.logiruta.cliente",
    // App pública: ubicación SOLO mientras se usa (para sugerir dirección de entrega). Sin segundo plano.
    androidPermissions: ["ACCESS_COARSE_LOCATION", "POST_NOTIFICATIONS"],
    infoPlist: {
      NSLocationWhenInUseUsageDescription: "LogiRuta usa tu ubicación solo mientras la app está abierta, para sugerir tu dirección de entrega.",
    },
  },
};

const clave = process.env.APP_VARIANT || "cliente";
const v = variantes[clave];
if (!v) throw new Error(`APP_VARIANT inválida: "${clave}". Usa "conductor" o "cliente".`);

module.exports = {
  expo: {
    name: v.name,
    slug: v.slug,
    version: "1.0.0",
    orientation: "portrait",
    android: { package: v.id, versionCode: 1, permissions: v.androidPermissions },
    ios: { bundleIdentifier: v.id, buildNumber: "1", supportsTablet: false, infoPlist: v.infoPlist },
    extra: { variante: clave },
  },
};
