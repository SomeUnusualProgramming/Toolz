import type { Localized, ToolContent } from '../../core/types';

export default {
  en: {
    title: 'Text line tools: sort, trim and remove duplicate lines',
    description: 'Clean up lists of text by trimming whitespace, removing blank or duplicate lines, sorting and reversing. Runs locally in your browser.',
    h1: 'Text line tools',
    intro: 'Apply useful cleanup operations to multi-line text. Combine trimming, blank-line removal, deduplication, sorting and reversing.',
    steps: [
      'Paste or type your text, with one item on each line.',
      'Select the line operations to apply.',
      'Copy the processed text or clear the input.',
    ],
    faq: [
      { q: 'Does sorting ignore letter case?', a: 'Yes. Sorting follows your selected language and ignores case; numbers in labels are sorted naturally.' },
      { q: 'Which duplicate is kept?', a: 'The first occurrence is kept. Enable trimming first if surrounding spaces should not distinguish lines.' },
      { q: 'Is my text uploaded?', a: 'No. All line processing happens in your browser.' },
    ],
  },
  pl: {
    title: 'Narzędzia do linii tekstu: sortowanie i usuwanie duplikatów',
    description: 'Porządkuj listy tekstu: przycinaj spacje, usuwaj puste i powtarzające się linie, sortuj i odwracaj kolejność. Działa lokalnie.',
    h1: 'Narzędzia do linii tekstu',
    intro: 'Porządkuj tekst wielowierszowy. Łącz przycinanie spacji, usuwanie pustych i powtarzających się linii, sortowanie oraz odwracanie.',
    steps: [
      'Wklej lub wpisz tekst, umieszczając każdy element w osobnej linii.',
      'Wybierz operacje, które chcesz wykonać.',
      'Skopiuj wynik albo wyczyść tekst.',
    ],
    faq: [
      { q: 'Czy sortowanie rozróżnia wielkość liter?', a: 'Nie. Sortowanie uwzględnia wybrany język, ale nie rozróżnia wielkości liter; liczby w nazwach sortuje naturalnie.' },
      { q: 'Który duplikat zostanie zachowany?', a: 'Zachowywane jest pierwsze wystąpienie. Włącz przycinanie spacji, jeśli nie mają one odróżniać linii.' },
      { q: 'Czy tekst jest wysyłany?', a: 'Nie. Wszystkie operacje na liniach odbywają się w przeglądarce.' },
    ],
  },
  es: {
    title: 'Herramientas para ordenar y limpiar líneas de texto',
    description: 'Limpia listas de texto quitando espacios, líneas vacías o duplicadas, y ordenando o invirtiendo el contenido. Funciona localmente en tu navegador.',
    h1: 'Herramientas para líneas de texto',
    intro: 'Aplica operaciones útiles a textos con varias líneas. Combina el recorte de espacios, la eliminación de líneas vacías o duplicadas, la ordenación y la inversión.',
    steps: [
      'Pega o escribe el texto, con un elemento en cada línea.',
      'Selecciona las operaciones que quieres aplicar.',
      'Copia el texto procesado o borra la entrada.',
    ],
    faq: [
      { q: '¿La ordenación distingue entre mayúsculas y minúsculas?', a: 'No. Ordena según el idioma seleccionado sin distinguir mayúsculas; los números de las etiquetas se ordenan de forma natural.' },
      { q: '¿Qué duplicado se conserva?', a: 'Se conserva la primera aparición. Activa primero el recorte si los espacios iniciales o finales no deben diferenciar líneas.' },
      { q: '¿Se sube mi texto?', a: 'No. Todo el procesamiento de líneas se realiza en tu navegador.' },
    ],
  },
  fr: {
    title: 'Outils pour trier et nettoyer les lignes de texte',
    description: 'Nettoyez des listes de texte en supprimant les espaces superflus, les lignes vides ou en double, puis en triant ou en inversant les lignes. Traitement local.',
    h1: 'Outils de lignes de texte',
    intro: 'Appliquez des opérations utiles aux textes multilignes. Combinez la suppression des espaces, des lignes vides ou en double, le tri et l’inversion.',
    steps: [
      'Collez ou saisissez votre texte, avec un élément par ligne.',
      'Sélectionnez les opérations à appliquer.',
      'Copiez le texte traité ou effacez la saisie.',
    ],
    faq: [
      { q: 'Le tri distingue-t-il les majuscules et les minuscules ?', a: 'Non. Le tri suit la langue sélectionnée sans tenir compte de la casse ; les nombres dans les libellés sont triés naturellement.' },
      { q: 'Quel doublon est conservé ?', a: 'La première occurrence est conservée. Activez d’abord la suppression des espaces si ceux-ci ne doivent pas différencier les lignes.' },
      { q: 'Mon texte est-il envoyé ?', a: 'Non. Toutes les opérations sur les lignes se déroulent dans votre navigateur.' },
    ],
  },
} satisfies Localized<ToolContent>;
