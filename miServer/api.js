// Consumiendo API con metodo POST

// async function init(username, password) {
//     const consumoApi = await fetch('http://localhost:3000/formulario-login', {
//         method: 'POST',
//         headers: {'Content-type': 'application/json'},
//         body: JSON.stringify({username, password}),
//     });
//     return { status: consumoApi.status, html: await consumoApi.text()};
// }

// init('Ricardo', 'Skrillex123').then(result => {
//     console.log('Codigo http: ', result.status);
// });

// async function init( modelo, exterior, interior, extras ) {
//     const miApi = await fetch('http://localhost:3000/form-configurator', {
//         method: 'POST',
//         headers: { 'Content-type': 'application/json' },
//         body: JSON.stringify({ modelo, exterior, interior, extras }),
//     });
//     return { status: miApi.status, html: await miApi.text() }
// }

// init('gle amg', 'blanco-perla', 'chocolate-tabaco', 'paquete de viaje').then(result => {
//     console.log('Estatus code: ', result.status);
// });


// async function init( nombre, apellido, correo, telefono, mensaje ) {
//     const queryParams = new URLSearchParams({
//         nombre,
//         apellido,
//         correo,
//         telefono,
//         mensaje,
//     });

//     const miApi = await fetch(`http://localhost:3000/formulario-contacto?${queryParams.toString()}`);

//     return { status: miApi.status, html: await miApi.text() }
// }

// init('mia', 'khalifa', 'mia000@outlook.com', '5525141137', 'Quiero el. mercedes').then(result => {
//     console.log('Estatus code: ', result.status);
// });







 


