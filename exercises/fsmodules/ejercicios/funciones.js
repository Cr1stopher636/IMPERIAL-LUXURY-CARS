// function sumar(num1, num2) {
//     let resultado;
//     resultado = num1 + num2
//     return resultado
// }

// let suma = sumar(2,2);
// console.log(suma);
// suma = sumar(8,8)
// console.log(suma)

// const { Prommise } = require('node:fs/promises');

// const first = new Promise((resolve, reject) => {
//     const ok = true;
//     if (ok) {
//         resolve('salio bien')
//     } else {
//         reject('salio mal')
//     }
// })
// first
//     .then((valor) => {
//         console.log(valor);
//     })
//     .catch(() => {
//         console.error();
//     })

// function init2(variable) {
//     console.log(`Este es el contenido: ${variable}`);
// }



// function init() {
//     const first = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const todoBien = true;
//             if (todoBien) {
//                 resolve('Salio bien la promesa despues de 1 segundo')
//             } else {
//                 reject('Salio mal la promesa despues de 1 segundo')
//             }
//         }, 1000);
//     });
//     first
//         .then((valor) => {
//             console.log(valor);
//         })
//         .catch((error) => {
//             console.error(error)
//         })
// }

// init();



