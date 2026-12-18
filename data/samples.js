/* Pulso · Textos de ejemplo para el modo libre
   Son textos originales de muestra; el usuario puede editarlos o borrarlos. */
(function () {
  'use strict';

  window.PULSO_DATA = window.PULSO_DATA || {};

  window.PULSO_DATA.samples = [
    {
      name: 'El bosque en calma (ejemplo)',
      content: `El bosque despertaba despacio. La niebla se enredaba entre los pinos y el rocío brillaba sobre la hierba como pequeñas monedas de plata. Un pájaro rompió el silencio con tres notas claras, y otro le respondió desde la otra orilla del sendero.

Caminé sin prisa, escuchando el crujido de las hojas bajo mis botas. Había llovido durante la noche y el aire olía a tierra mojada. En la curva del camino, un banco de madera esperaba junto a un roble enorme. Me senté un momento y miré hacia arriba: las ramas se abrían como una catedral verde.

A lo lejos se oyó una campana. Era la hora de volver, pero me quedé un minuto más, suficiente para guardar en la memoria la luz de aquella mañana.`
    },
    {
      name: 'Función en JavaScript (ejemplo)',
      content: `function calcularPromedio(numeros) {
  if (numeros.length === 0) {
    return 0;
  }

  let suma = 0;
  for (const numero of numeros) {
    suma += numero;
  }

  return suma / numeros.length;
}

const notas = [7, 8, 6, 9, 10];
const promedio = calcularPromedio(notas);

console.log('Promedio:', promedio);
if (promedio >= 7) {
  console.log('¡Buen trabajo!');
}`
    },
    {
      name: 'Carta breve (ejemplo)',
      content: `Hola, Marta:

Te escribo desde la biblioteca, donde por fin he encontrado un rincón tranquilo junto a la ventana. ¿Cómo va todo por allí? Espero que el nuevo trabajo te esté tratando bien.

Quería contarte que el sábado iremos al mercado de la plaza. Si te animas, podemos quedar a las diez y desayunar juntos antes de dar una vuelta. Avísame cuando puedas.

Un abrazo,
Lucía`
    }
  ];
})();
