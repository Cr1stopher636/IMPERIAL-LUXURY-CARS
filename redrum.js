// function init() {
//     const lista = Object.freeze(['ricardo', 'germany']); // Congela un objeto a nivel superficial
//     init2(lista);
// }

// function init2(elements) {
//     elements.push('fernanda');
//     console.log('Este es el contenido:', elements);
// }

// init();

// IIFE
(() => {
    const lista = ['ricardo', 'germany'];
    console.log('Se ejecutó al instante:', lista);

})();