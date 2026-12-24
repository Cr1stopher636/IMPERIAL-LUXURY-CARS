// Leyendo archivos con el modulo de node.js

// const fs = require ('node:fs');
// const fs = require ('node:fs/promises');
// const path = require ('node:path');


// Promesas Normales
// const miPromise = new Promise((resolve, reject) => {
//     const exito = true;

//     if (exito) {
//         resolve('Salio bien la promesa')
//     } else {
//         reject(new Error, 'Salio mal la promesa');
//     }
// });

//Promesas con async/await
// async function init() {
//     const leer = await fs.readFile('expressServer.js', 'utf-8');
//     console.log(`Este es el contenido --> \n \n ${leer}`);
// }

// init();


// // miPromise - Ejecución de promesas
// .then(mensaje => {
//     console.log(mensaje)
// })

// .catch(error => {
//     console.error(error);
// });



// console.log(path.dirname('promesas.js')); //Devuelve el nombre del directorio padre de una ruta excluyendo el último segmento y las barras finales
// console.log(path.extname('archivo32.txt')); //Devuelve la extensión de la ruta desde la ultima aparcición del caracter 

// console.log(path.join('miServer', 'promesas.js')); - Para unir rutas


// Asincrona con async/await
// async function example() {
//     const leer = await fs.readFile('../exercises/archivo32.txt', 'utf-8');
//     console.log(leer);
// }

// example();

// Objeto y dentro una promesa



// const promise = new Promise((resolve, reject) => {
//     const primerObjeto = {
//         'nombre': 'veronica',
//         'edad': 23,
//         'nacionalidad': 'rusa'
//     };
//     variable(primerObjeto);
//     resolve(primerObjeto);
// });

// function variable(valorObjeto) {
//     console.log(valorObjeto);
// }

// promise.then((result) => {
//     console.log(result);
// })




// Asincrona con callbacks
// fs.readFile('expressServer.js', 'utf-8', (err, text) => {
//     if (err) {
//         console.error('Salio mal')
//         return
//     }
//     console.log(text);
// })



// Sincrona
// const data = fs.readFileSync('expressServer.js', 'utf8');
// console.log('Estos son los datos sincronos 👍🏻', '\n', data);

function init() {
    const primerObjeto = {
        'marca': 'bmw',
        'nacionalidad': 'alemania',
        'año': 2019
    }
    console.log(primerObjeto);
}



init();






