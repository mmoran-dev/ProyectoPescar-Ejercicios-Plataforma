const NOMBRE_NEGOCIO = "Fashion Hair";
let nombreCliente = "Lorena";
let apellidoCliente = "Gonzalez"
let servicioSeleccionado = 1;
let precioBaseServicio = 0;
let cupoDisponible = 2;
let codigoCuponIngresado = "FASHION20";
let turnoConfirmado = false;
let descuento = 0;
let precioFinal;


console.log("----------Bienvenido/a a",NOMBRE_NEGOCIO, "------------");
console.log("Reserva de cliente: ",nombreCliente, apellidoCliente);

if (cupoDisponible > 0){
    if (servicioSeleccionado === 1){
        console.log("Servicio Seleccionado Corte de Pelo.")
        precioBaseServicio = 20000;
        turnoConfirmado = true;
        cupoDisponible = cupoDisponible - 1;
    }else if(servicioSeleccionado === 2){
        console.log("Servicio Seleccionado Color y Lavado.")
        precioBaseServicio = 40000;
        turnoConfirmado = true;
        cupoDisponible = cupoDisponible - 1;
    }else if(servicioSeleccionado === 3){
        console.log("Servicio Seleccionado Tratamiento capilar.")
        precioBaseServicio = 25000;
        turnoConfirmado = true;
        cupoDisponible = cupoDisponible - 1;
    }else{
        console.log("Servicio no valido, Fin.")
    }
}else {
    console.log("Reserva cancelada no hay cupos disponibles.");   
    }


if (codigoCuponIngresado === "FASHION20" && turnoConfirmado === true){
    descuento = precioBaseServicio * 0.20;
    precioFinal = precioBaseServicio - descuento;
    console.log("Se aplico un descuento del 20% a tu reserva");
    
}else {
    precioFinal = precioBaseServicio;
}

if (turnoConfirmado === true){
    console.log("Cupos restantes: ", cupoDisponible);
    console.log("Precio Base: $",precioBaseServicio);
    console.log("Descuento: $",descuento);
    console.log("Precio Final de tu reserva: $", precioFinal);
    console.log("¡Reserva confirmada con éxito! Muchas gracias por elegirnos, te esperamos en tu turno.");
}
