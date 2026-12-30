// Consumiedo una API con callbacks
// fetch('http://localhost:3000/formulario-contacto', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({ nombre: 'Ricardo', apellido: 'yañez', correo: 'r@correo.com', telefono: 5525141137, mensaje: 'Hola quiero el mercedes benz' }),
// })
//   .then(async (res) => {
//     const data = await res.text();
//     if (!res.ok) throw new Error(data || `Error HTTP: ${res.status}`);
//     return data;
//   })
//   .then((resultado) => console.log('Enviado:', resultado))
//   .catch((err) => console.error(err));

// Consumiedo una API con async/await
// async function init(modelo, exterior, interior, extras ) {
//     const consumoApi = await fetch('http://localhost:3000/form-configurator', {
//         method: 'POST',
//         headers: {'Content-type': 'application/json'},
//         body: JSON.stringify({modelo, exterior, interior, extras }),
//     });
//     return { status: consumoApi.status, html: await consumoApi.text()};
// }

// init('continental gt', 'blanco perla', 'blanco', 'Paquete de viaje' ).then(result => {
//   console.log(`codigo http: ${result.status}`);
// });








