
// Nombre del negocio
const NOMBRE_NEGOCIO = "Fashion Hair";

// Datos de la reserva
let nombreCliente = "Lorena";
let apellidoCliente = "Gonzalez";
let servicioSeleccionado = 1;
let dineroIngresado = 25000;
let precioServicio = 0;
let vuelto = 0;

// Precios de los servicios
const PRECIO_CORTE = 20000;
const PRECIO_COLOR_LAVADO = 40000;
const PRECIO_TRATAMIENTO = 25000;

// Bienvenida y datos del cliente
console.log("---------- Bienvenido/a a", NOMBRE_NEGOCIO, "----------");
console.log("Cliente:", nombreCliente, apellidoCliente);

// Evaluación del servicio seleccionado
if (servicioSeleccionado === 1) {
    console.log("Servicio seleccionado: Corte de pelo");
    precioServicio = PRECIO_CORTE;

} else if (servicioSeleccionado === 2) {
    console.log("Servicio seleccionado: Color y Lavado");
    precioServicio = PRECIO_COLOR_LAVADO;

} else if (servicioSeleccionado === 3) {
    console.log("Servicio seleccionado: Tratamiento capilar");
    precioServicio = PRECIO_TRATAMIENTO;

} else {
    console.log("Error: El servicio seleccionado no existe.");
}

// Verificación del pago
if (precioServicio > 0) {

    console.log("Precio del servicio: $", precioServicio);
    console.log("Dinero ingresado: $", dineroIngresado);

    if (dineroIngresado >= precioServicio) {

        // Calculamos el vuelto
        vuelto = dineroIngresado - precioServicio;

        console.log("¡Pago realizado correctamente!");
        console.log("Vuelto: $", vuelto);
        console.log("¡Turno confirmado! Gracias por elegir Fashion Hair.");

    } else {

        // Calculamos cuánto dinero falta
        let dineroFaltante = precioServicio - dineroIngresado;

        console.log("Dinero insuficiente. Te faltan $" + dineroFaltante);
    }
}
