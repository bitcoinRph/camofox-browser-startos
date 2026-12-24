import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.18.1:4',
  releaseNotes: {
    en_US:
      'Wrapper-only release: build the package with StartOS SDK 5.0.1, which fixes published advisories in the SDK (fast-xml-parser and others). Needs StartOS 0.4.3 or later. The pinned runtime image is unchanged. Additional browser-source changes are not yet in that image. No persistent data changes.',
    es_ES:
      'Versión solo del paquete: compila el paquete con el SDK 5.0.1 de StartOS, que corrige avisos publicados en el SDK (fast-xml-parser y otros). Requiere StartOS 0.4.3 o posterior. La imagen de ejecución fijada no cambia. Los cambios adicionales del navegador aún no están en esa imagen. No hay cambios de datos persistentes.',
    de_DE:
      'Reine Paketversion: baut das Paket mit dem StartOS-SDK 5.0.1, das veröffentlichte Sicherheitshinweise im SDK (fast-xml-parser und andere) behebt. Benötigt StartOS 0.4.3 oder neuer. Das festgelegte Laufzeit-Image bleibt unverändert. Zusätzliche Browser-Änderungen sind noch nicht darin enthalten. Persistente Daten bleiben unverändert.',
    pl_PL:
      'Wydanie wyłącznie opakowania: buduje pakiet z SDK StartOS 5.0.1, które usuwa opublikowane luki w SDK (fast-xml-parser i inne). Wymaga StartOS 0.4.3 lub nowszego. Przypięty obraz uruchomieniowy pozostaje bez zmian. Dodatkowe zmiany źródłowe przeglądarki nie są jeszcze w tym obrazie. Dane trwałe pozostają bez zmian.',
    fr_FR:
      'Version du paquet uniquement : construit le paquet avec le SDK StartOS 5.0.1, qui corrige des avis publiés dans le SDK (fast-xml-parser et d’autres). Nécessite StartOS 0.4.3 ou plus récent. L’image d’exécution épinglée reste inchangée. Les modifications supplémentaires du navigateur ne sont pas encore dans cette image. Aucune donnée persistante ne change.',
  },
  // Repository-only release. Never rewrite profiles, credentials, or settings.
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
