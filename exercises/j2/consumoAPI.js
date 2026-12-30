// CONSUMIENDO UNA API con .then y catch

fetch("http://localhost:3000/formulario-login")





// function init() {
//     const persona = {
//         nombre: 'Andres',
//         edad: 20,
//         nacionalidad: 'mexicano',
//     };
//     console.log(typeof(JSON.stringify(persona)));
// }

// init();











// .then(res => res.json())
// .then(items => {
//     console.log(items)
// })

// .catch(err => {
//     console.error('Error al consumir la API');
// })




// CONSUMIENDO APIS CON ASYNC AWAIT

// async function init(username, password) {
//     const request = await fetch('http://localhost:3000/formulario-login', {
//         method: 'POST',
//         headers: { 'Content-type': 'application/json' },
//         body: JSON.stringify({ username, password }),
//     });
//     return { status: request.status, html: await request.text()};
// }

// init('jorge', 'Mariano888').then(items => {
//     console.log(items);
// });










