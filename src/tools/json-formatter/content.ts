import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'JSON formatter and validator online',
    description:
      'Beautify, minify and validate JSON in your browser. See parse errors instantly. Nothing is uploaded — your data stays local.',
    h1: 'JSON formatter',
    intro: 'Paste JSON to pretty-print it, minify it, or check that it is valid. The whole tool runs on your device.',
    steps: [
      'Paste your JSON into the box.',
      'Choose an indent size, then press Beautify — or Minify for a single line.',
      'Fix any error message the parser shows, then copy the result.',
    ],
    faq: [
      { q: 'Is my JSON sent to a server?', a: 'No. Parsing and formatting happen in your browser only.' },
      { q: 'Why do I get a parse error?', a: 'JSON is strict: keys need double quotes, no trailing commas, and no comments. The error message points near the problem.' },
      { q: 'Can I format a large file?', a: 'Yes for typical API payloads. Extremely large texts may slow down the tab because everything stays in memory.' },
      { q: 'Does minify remove spaces only?', a: 'It re-serialises the parsed value as compact JSON. Invalid input is not changed.' },
    ],
  },
  pl: {
    title: 'Formatter i walidator JSON online',
    description:
      'Upiększaj, minifikuj i waliduj JSON w przeglądarce. Błędy składni od razu. Nic nie jest wysyłane — dane zostają lokalnie.',
    h1: 'Formatter JSON',
    intro: 'Wklej JSON, aby go ładnie sformatować, zminifikować albo sprawdzić poprawność. Całość działa na Twoim urządzeniu.',
    steps: [
      'Wklej JSON do pola.',
      'Ustaw wcięcie i naciśnij Upiększ — albo Minifikuj, by dostać jedną linię.',
      'Popraw ewentualny błąd parsera i skopiuj wynik.',
    ],
    faq: [
      { q: 'Czy JSON trafia na serwer?', a: 'Nie. Parsowanie i formatowanie odbywają się tylko w przeglądarce.' },
      { q: 'Dlaczego dostaję błąd?', a: 'JSON jest ścisły: klucze w cudzysłowach, bez przecinków na końcu i bez komentarzy. Komunikat wskazuje okolice problemu.' },
      { q: 'Czy ogarnie duży plik?', a: 'Tak dla typowych odpowiedzi API. Bardzo duże teksty mogą spowolnić kartę, bo wszystko zostaje w pamięci.' },
      { q: 'Czy minifikacja tylko kasuje spacje?', a: 'Ponownie serializuje sparsowaną wartość do zwartego JSON. Niepoprawne dane nie są zmieniane.' },
    ],
  },
  es: {
    title: 'Formatear y validar JSON en línea',
    description: 'Embellece, minifica y valida JSON en tu navegador. Consulta los errores de análisis al instante. No se sube nada: tus datos permanecen localmente.',
    h1: 'Formateador de JSON',
    intro: 'Pega JSON para darle formato, minificarlo o comprobar que sea válido. Toda la herramienta se ejecuta en tu dispositivo.',
    steps: [
      'Pega el JSON en el cuadro.',
      'Elige el tamaño de sangría y pulsa Embellecer, o Minificar para obtener una sola línea.',
      'Corrige los errores que indique el analizador y copia el resultado.',
    ],
    faq: [
      { q: '¿Se envía mi JSON a un servidor?', a: 'No. El análisis y el formato se realizan únicamente en tu navegador.' },
      { q: '¿Por qué aparece un error de análisis?', a: 'JSON es estricto: las claves deben llevar comillas dobles y no se permiten comas finales ni comentarios. El mensaje señala la zona del problema.' },
      { q: '¿Puedo formatear un archivo grande?', a: 'Sí, para cargas habituales de API. Los textos enormes pueden ralentizar la pestaña porque todo se procesa en memoria.' },
      { q: '¿Minificar solo elimina espacios?', a: 'El valor analizado se vuelve a serializar como JSON compacto. Las entradas no válidas no se modifican.' },
    ],
  },
  fr: {
    title: 'Formater et valider du JSON en ligne',
    description: 'Embellissez, minifiez et validez du JSON dans votre navigateur. Les erreurs d’analyse apparaissent immédiatement. Rien n’est envoyé : vos données restent locales.',
    h1: 'Formateur JSON',
    intro: 'Collez du JSON pour le mettre en forme, le minifier ou vérifier sa validité. L’outil fonctionne entièrement sur votre appareil.',
    steps: [
      'Collez votre JSON dans le champ.',
      'Choisissez la taille de l’indentation, puis cliquez sur Embellir, ou sur Minifier pour obtenir une seule ligne.',
      'Corrigez les erreurs signalées par l’analyseur, puis copiez le résultat.',
    ],
    faq: [
      { q: 'Mon JSON est-il envoyé à un serveur ?', a: 'Non. L’analyse et le formatage se font uniquement dans votre navigateur.' },
      { q: 'Pourquoi ai-je une erreur d’analyse ?', a: 'JSON est strict : les clés doivent être entre guillemets doubles, sans virgule finale ni commentaire. Le message indique où chercher.' },
      { q: 'Puis-je formater un gros fichier ?', a: 'Oui pour les charges utiles d’API habituelles. Les textes extrêmement volumineux peuvent ralentir l’onglet, car tout reste en mémoire.' },
      { q: 'La minification supprime-t-elle seulement les espaces ?', a: 'La valeur analysée est resérialisée en JSON compact. Une entrée non valide n’est pas modifiée.' },
    ],
  },
} satisfies Localized<ToolContent>;
