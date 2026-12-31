function init() {
    const usuario = {
        nombre: "ricardo", rol: "programador",
        edad: 23,
        profesión: "Ingeniero en software"
    };

    const usuario2 = {
        nombre: "andrea", rol: "UX",
        edad: 21,
        profesión: "Licenciada en Mercadotecnia"
    };

    const usuario3 = {
        nombre: "Renata", rol: "IU",
        edad: 19,
        profesión: "Ingeniera industrial"
    };
    console.log(usuario, usuario2, usuario3);
}
// function init2(result) {
//     console.log(result)
// }

module.exports = { init }; // Exporta el objeto