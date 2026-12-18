/* Pulso · Datos del plan de lecciones
   Se carga como script clásico para que la app funcione también con file:// */
(function () {
  'use strict';

  window.PULSO_DATA = window.PULSO_DATA || {};

  window.PULSO_DATA.units = [
    {
      id: 'base',
      title: 'Fila base',
      keys: 'a s d f g h j k l ñ',
      description: 'Coloca los dedos y memoriza la posición de partida. Aquí nace todo lo demás.'
    },
    {
      id: 'superior',
      title: 'Fila superior',
      keys: 'q w e r t y u i o p',
      description: 'Sube desde la fila base sin perder el contacto con las teclas guía.'
    },
    {
      id: 'inferior',
      title: 'Fila inferior',
      keys: 'z x c v b n m , . -',
      description: 'Baja con el dedo correcto y vuelve siempre a la guía.'
    },
    {
      id: 'numeros',
      title: 'Números y símbolos',
      keys: '1 2 3 4 5 6 7 8 9 0 · ! ? @ #',
      description: 'La fila numérica y los símbolos que más se usan al escribir y programar.'
    },
    {
      id: 'puntuacion',
      title: 'Mayúsculas y puntuación',
      keys: 'Shift · tildes · ñ · ¿ ¡',
      description: 'Mayúsculas, tildes, diéresis y los signos propios del español.'
    },
    {
      id: 'palabras',
      title: 'Palabras frecuentes',
      keys: 'de la que el en y…',
      description: 'Las palabras que aparecen en casi todo lo que escribes, hasta hacerlas automáticas.'
    },
    {
      id: 'frases',
      title: 'Frases y párrafos cortos',
      keys: 'ritmo · precisión · constancia',
      description: 'Frases reales para unir velocidad, ritmo y precisión en textos con sentido.'
    }
  ];

  window.PULSO_DATA.lessons = [
    /* ───────────── 1. Fila base ───────────── */
    {
      id: 'l01',
      unit: 'base',
      title: 'Teclas guía',
      goal: 'Coloca los dedos en asdf jklñ sin mirar.',
      tip: 'Los índices van sobre F y J (tienen una pequeña marca en relieve). Los meñiques sobre A y Ñ.',
      text: 'asdf jklñ asdf jklñ fdsa ñlkj aa ss dd ff jj kk ll ññ asdf jklñ fdsa ñlkj'
    },
    {
      id: 'l02',
      unit: 'base',
      title: 'Palabras con la fila base',
      goal: 'Combina letras de la fila base con pulsaciones limpias.',
      tip: 'No mires el teclado: si dudas, vuelve a colocar los dedos en la guía y pulsa.',
      text: 'ala sala falda faja jaula alas sal las gas hadas gafas galas jala sala falda jaula'
    },
    {
      id: 'l03',
      unit: 'base',
      title: 'Índices: g y h',
      goal: 'Estira los índices hacia dentro para pulsar G y H.',
      tip: 'G la pulsa el índice izquierdo y H el índice derecho. El resto de dedos no se mueve.',
      text: 'halla las gafas hadas gas sala falda jaula faja hada sal las alas gafa hada halla'
    },
    {
      id: 'l04',
      unit: 'base',
      title: 'Ritmo en la fila base',
      goal: 'Mantén un ritmo constante sin perder la precisión.',
      tip: 'Piensa en un ritmo regular, como un metrónomo. Mejor lento y limpio que rápido y sucio.',
      text: 'las alas la sala la falda la jaula las gafas las hadas la faja las alas la sala la falda'
    },
    {
      id: 'l05',
      unit: 'base',
      title: 'Desafío fila base',
      goal: 'Repasa toda la fila base a velocidad cómoda.',
      tip: 'Vuelve a la fila guía después de cada palabra. Los dedos nunca se quedan «flotando».',
      text: 'asdf jklñ fdsa ñlkj halla las gafas halla la falda sal gas sala jaula faja alas hadas'
    },

    /* ───────────── 2. Fila superior ───────────── */
    {
      id: 'l06',
      unit: 'superior',
      title: 'Las vocales de arriba',
      goal: 'Sube a e, i, o, u desde la fila base.',
      tip: 'Sube el dedo que corresponde y vuelve a su tecla guía: e con medio izquierdo, i con medio derecho.',
      text: 'el sol la sopa el pato el peso la isla el pelo el dedo la pipa el topo la pisada el suelo'
    },
    {
      id: 'l07',
      unit: 'superior',
      title: 'Las letras q y w',
      goal: 'Pulsa Q y W con el meñique y el anular izquierdos.',
      tip: 'Q es del meñique izquierdo; W del anular izquierdo. Ambos vuelven a A y S.',
      text: 'queso kiwi wifi queso kiwi wifi el queso el kiwi el wifi que qui wa we queso wifi'
    },
    {
      id: 'l08',
      unit: 'superior',
      title: 'La fila superior completa',
      goal: 'Incorpora r, t, y, p, o a palabras conocidas.',
      tip: 'R y T son del índice izquierdo; Y y U del índice derecho. P pertenece al meñique derecho.',
      text: 'el rey la rata la tarta el retrato el teatro el trato la ruta el topo la isla el puerto'
    },
    {
      id: 'l09',
      unit: 'superior',
      title: 'Velocidad superior',
      goal: 'Encadena palabras con la fila superior a ritmo estable.',
      tip: 'Intenta no frenar entre palabras: el espacio también es una pulsación que se aprende.',
      text: 'la sopa el pato el queso el kiwi el rey la tarta el teatro la isla el retrato el topo'
    },
    {
      id: 'l10',
      unit: 'superior',
      title: 'Repaso de la fila superior',
      goal: 'Combina fila base y fila superior con soltura.',
      tip: 'Si notas tensión en los hombros, baja los codos y respira. La mano relajada escribe mejor.',
      text: 'el que lee y el que oye la sopa el queso el kiwi la tarta el rey la isla el teatro la ruta'
    },

    /* ───────────── 3. Fila inferior ───────────── */
    {
      id: 'l11',
      unit: 'inferior',
      title: 'La fila inferior: z, x, c, v',
      goal: 'Baja con el meñique, anular y medio izquierdos.',
      tip: 'Z es del meñique izquierdo, X del anular y C del medio. V la pulsa el índice izquierdo.',
      text: 'zaz xex cic vuv la vaca la caza el vino el zumo la voz la cena el vicio la vez'
    },
    {
      id: 'l12',
      unit: 'inferior',
      title: 'La fila inferior: b, n, m',
      goal: 'Pulsa B, N y M con los índices y el anular derechos.',
      tip: 'B es del índice izquierdo; N y M del índice derecho. No mires: baja el dedo correcto.',
      text: 'banana banda banco nube mundo mano mono bomba nombre un buen nombre una mano un mundo'
    },
    {
      id: 'l13',
      unit: 'inferior',
      title: 'Fila inferior completa',
      goal: 'Mezcla todas las letras de la fila inferior.',
      tip: 'Las comas y los puntos también son parte de la fila inferior: , con medio derecho y . con anular derecho.',
      text: 'la vaca, el vino, el zumo, la nube, el banco, la mano, el mundo, la caza, la voz, la cena.'
    },
    {
      id: 'l14',
      unit: 'inferior',
      title: 'Coma y punto',
      goal: 'Usa la coma y el punto sin levantar las manos.',
      tip: 'La coma se pulsa con el dedo medio derecho y el punto con el anular derecho. El punto final termina la frase.',
      text: 'la vaca come, el vino espera, la nube pasa y el mundo gira. la caza sigue, el zumo descansa, la mano escribe.'
    },
    {
      id: 'l15',
      unit: 'inferior',
      title: 'Repaso de la fila inferior',
      goal: 'Frase completa con las tres filas de letras.',
      tip: 'Ya tienes todo el alfabeto. Ahora lo importante es volver a la fila guía después de cada pulsación.',
      text: 'la caza del zorro, el vuelo del cuervo, el banco del pueblo y la vaca del vecino. el mundo gira y la mano escribe.'
    },

    /* ───────────── 4. Números y símbolos ───────────── */
    {
      id: 'l16',
      unit: 'numeros',
      title: 'Números del 1 al 5',
      goal: 'Pulsa la fila numérica con los dedos de la mano izquierda.',
      tip: '1 y 4 con el índice izquierdo, 2 con el anular, 3 con el medio y 5 con el índice izquierdo.',
      text: '1 2 3 4 5 12 23 34 45 51 15 25 35 41 52 11 22 33 44 55 123 345 451 512 214 325'
    },
    {
      id: 'l17',
      unit: 'numeros',
      title: 'Números del 6 al 0',
      goal: 'Pulsa la fila numérica con la mano derecha.',
      tip: '6 y 7 con el índice derecho, 8 con el medio, 9 con el anular y 0 con el meñique derecho.',
      text: '6 7 8 9 0 67 78 89 90 06 60 75 86 97 108 690 789 890 567 678 780 890 901 67 90'
    },
    {
      id: 'l18',
      unit: 'numeros',
      title: 'Números en contexto',
      goal: 'Escribe cantidades reales con cifras y palabras.',
      tip: 'Mantén los dedos en la fila guía entre número y número: la mano se desplaza, no salta.',
      text: 'el año 2024, 15 minutos, 350 gramos, 1200 metros, 75 personas, 8 jornadas, 4 libros y 20 sillas.'
    },
    {
      id: 'l19',
      unit: 'numeros',
      title: 'Símbolos con Shift',
      goal: 'Aprende los símbolos que comparten tecla con números y signos.',
      tip: 'Mantén Shift con el meñique de la mano contraria y pulsa el símbolo. ¡ y ¿ comparten tecla.',
      text: '¡Hola! ¿Listo? (3/4) 50% & 10 = 0,75. ¡Bien! ¿Vamos? 1! 2" 3· 4$ 5% 6& 7/ 8( 9) 0='
    },
    {
      id: 'l20',
      unit: 'numeros',
      title: 'Símbolos y combinaciones',
      goal: 'Practica @, #, € y otros símbolos de uso diario.',
      tip: 'En la disposición española, @ es AltGr+2, # es AltGr+3 y € es AltGr+E. El teclado virtual te lo recuerda.',
      text: 'correo@ejemplo.com, #1 #2, (55) 100%, 3/4 & 2+2=4, precio 25€, taller #3, 10% de 250 = 25.'
    },

    /* ───────────── 5. Mayúsculas y puntuación ───────────── */
    {
      id: 'l21',
      unit: 'puntuacion',
      title: 'Mayúsculas con Shift',
      goal: 'Escribe nombres propios e inicios de frase.',
      tip: 'Usa el Shift de la mano contraria a la letra. Si la letra es de la mano izquierda, pulsa el Shift derecho.',
      text: 'Ana, Luis, Marta y Pedro. Hola, mundo. El Sol y la Luna. Bienvenidos a clase. Madrid, Sevilla, Bogotá y Lima.'
    },
    {
      id: 'l22',
      unit: 'puntuacion',
      title: 'Tildes: á é í ó ú',
      goal: 'Escribe palabras con tilde usando la tecla de acento.',
      tip: 'Pulsa primero la tecla ´ (a la derecha de la Ñ) y después la vocal. Con Shift obtienes diéresis.',
      text: 'mamá, papá, café, sofá, país, árbol, música, teléfono, miércoles, sábado, lápiz, balón, Perú, análisis.'
    },
    {
      id: 'l23',
      unit: 'puntuacion',
      title: 'La ñ y la diéresis',
      goal: 'Diferencia ñ de n y practica ü.',
      tip: 'La Ñ está a la derecha de la L. Para la Ü pulsa Shift+´ y luego U.',
      text: 'año, niño, mañana, señor, español, pingüino, vergüenza, cigüeña, sueño, otoño, uña, pequeño, bilingüe, piragüista.'
    },
    {
      id: 'l24',
      unit: 'puntuacion',
      title: 'Signos de apertura ¿ ¡',
      goal: 'Abre y cierra preguntas y exclamaciones en español.',
      tip: '¿ está en Shift+¡. Acuérdate de abrir siempre con ¿ o ¡ antes de la frase.',
      text: '¿Qué tal? ¡Muy bien! ¿Cómo estás? ¡Hasta luego! ¿Vienes hoy? ¡Claro que sí! ¿Dónde vives? ¡Qué bonito!'
    },
    {
      id: 'l25',
      unit: 'puntuacion',
      title: 'Puntuación completa',
      goal: 'Integra comillas, dos puntos, punto y coma y tildes.',
      tip: 'Las comillas dobles se escriben con Shift+2. Respira en cada signo en lugar de correr.',
      text: 'María dijo: "Hola, ¿cómo estás?" ¡Bien! Gracias; hasta mañana. El niño comió pan, queso y fruta. ¿Quieres más café?'
    },

    /* ───────────── 6. Palabras frecuentes ───────────── */
    {
      id: 'l26',
      unit: 'palabras',
      title: 'Palabras esenciales I',
      goal: 'Automatiza los artículos y preposiciones más comunes.',
      tip: 'No pienses letra a letra: reconoce la palabra completa y deja que los dedos la escriban.',
      text: 'de la que el en y a los se del las un por con no una su para es al lo como más pero sus le ya o este sí porque está entre'
    },
    {
      id: 'l27',
      unit: 'palabras',
      title: 'Palabras esenciales II',
      goal: 'Practica adverbios, pronombres y conectores frecuentes.',
      tip: 'Mantén un ritmo regular, sin acelerar en las palabras cortas ni frenar en las largas.',
      text: 'cuando muy sin sobre también me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos esto mí antes algunos qué unos yo otro otra él tanto esa estos mucho quienes nada cual poco ella'
    },
    {
      id: 'l28',
      unit: 'palabras',
      title: 'Verbos frecuentes',
      goal: 'Escribe en infinitivo los verbos más usados.',
      tip: 'Las terminaciones -ar, -er, -ir se repiten mucho. Aprovecha ese patrón para ganar velocidad.',
      text: 'ser estar tener hacer poder decir ir ver dar saber querer llegar pasar deber poner parecer quedar creer hablar llevar dejar seguir encontrar llamar venir pensar salir volver tomar conocer vivir sentir tratar mirar contar'
    },
    {
      id: 'l29',
      unit: 'palabras',
      title: 'Palabras con acento',
      goal: 'Mantén la precisión con tildes en palabras frecuentes.',
      tip: 'La tilde no es un adorno: cuenta como una pulsación más. Si dudas, escribe despacio y correcto.',
      text: 'más también después así está sólo día país años todavía según único teléfono información fácil difícil música números rápidamente práctica'
    },

    /* ───────────── 7. Frases y párrafos cortos ───────────── */
    {
      id: 'l30',
      unit: 'frases',
      title: 'Refranes',
      goal: 'Escribe frases cortas con sentido y puntuación.',
      tip: 'Lee la frase completa antes de empezar. Saber qué viene ayuda a no tropezar.',
      text: 'No por mucho madrugar amanece más temprano. A quien madruga, Dios le ayuda. Quien siembra vientos, recoge tempestades.'
    },
    {
      id: 'l31',
      unit: 'frases',
      title: 'Una casa al final del camino',
      goal: 'Mantén el ritmo durante un párrafo breve.',
      tip: 'Agrupa las palabras en bloques con sentido: «La casa estaba / al final del camino».',
      text: 'La casa estaba al final del camino. Un árbol viejo cubría la entrada y el silencio llenaba el jardín. Nadie recordaba quién vivió allí, pero todos saludaban al pasar.'
    },
    {
      id: 'l32',
      unit: 'frases',
      title: 'Diálogo',
      goal: 'Combina comillas, preguntas y mayúsculas.',
      tip: 'Después de los dos puntos y de las comillas, la frase empieza con mayúscula. Mantén la calma en cada signo.',
      text: 'Ana preguntó: "¿Vienes con nosotros?" Yo respondí: "Ahora no, tengo que terminar esto." Ella sonrió: "Vale, te espero abajo."'
    },
    {
      id: 'l33',
      unit: 'frases',
      title: 'Tecnología',
      goal: 'Escribe un párrafo con vocabulario técnico.',
      tip: 'Las palabras largas se escriben mejor por sílabas rítmicas: pro-gra-ma-ción, ins-truc-ción.',
      text: 'La programación es el arte de decirle a una máquina lo que debe hacer. Cada línea de código es una instrucción precisa y cada error, una oportunidad para aprender.'
    },
    {
      id: 'l34',
      unit: 'frases',
      title: 'Trabalenguas',
      goal: 'Un buen reto de precisión con tildes y letras difíciles.',
      tip: 'No corras: este texto está hecho para fallar si te precipitas. Prioriza la precisión sobre la velocidad.',
      text: 'El veloz murciélago hindú comía feliz cardillo y kiwi. La cigüeña tocaba el saxofón detrás del palenque de paja. Tres tristes tigres tragaban trigo en un trigal.'
    },
    {
      id: 'l35',
      unit: 'frases',
      title: 'Práctica final',
      goal: 'Completa el plan demostrando velocidad y precisión.',
      tip: 'Ya conoces todas las teclas. Escribe con intención, corrige sin frustrarte y disfruta del resultado.',
      text: 'Escribir bien no consiste solo en pulsar teclas con rapidez; consiste en pensar, corregir y volver a intentarlo. La práctica constante convierte el esfuerzo en costumbre, y la costumbre, en dominio.'
    }
  ];

  window.PULSO_DATA.minAccuracy = 90;
  window.PULSO_DATA.starRules = [
    { stars: 3, accuracy: 98, pps: 0.5, label: '98% de precisión y 0,50 PPS' },
    { stars: 2, accuracy: 95, pps: 0.35, label: '95% de precisión y 0,35 PPS' },
    { stars: 1, accuracy: 90, pps: 0, label: '90% de precisión' }
  ];
})();
