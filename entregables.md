Módulo 4
1) Ingeniería de Prompts Aplicada: El texto literal del Prompt de Contexto Total (PCT) que redactaste para guiar a la IA.

Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
Necesito que escribas el código de lógica principal para mi archivo app.js correspondiente a mi proyecto: Fashion-Hair Peluqueria .


Contexto de Datos de Entrada:
- Declara una constante para el nombre comercial de la empresa.
- Declara variables mutables con let para simular una reserva en caja: cliente, servicioElegido, dineroIngresado, etc.
- Declara las constantes de precios fijos de los servicios que ofrece el negocio.


Reglas Lógicas de Negocio (Algoritmo):
- Modela la evaluación condicional mediante if / else if / else para verificar qué servicio seleccionó el cliente.
- Realiza la comparación financiera para verificar si el dinero ingresado cubre el costo del servicio.
- Si el dinero cubre el costo, calcula el vuelto y muestra un mensaje de confirmación en consola.
- Si no cubre, muestra una alerta indicando cuánto dinero falta.
- Si el servicio no existe, muestra un mensaje de error en el bloque else final.


Restricciones Técnicas:
- Devuélveme el código JavaScript puro, estructurado, bajo convención camelCase, con comentarios explicativos cortos y sin funciones avanzadas no vistas en los fundamentos.
este es mi readme
Fashion Hair


1. Definición del Producto y Modelo de Negocio


1.1 Ficha del Emprendimiento


Nombre de la plataforma / marca: Fashion Hair.


Sector / Rubro: Peluquería y belleza.


Propuesta de valor: Permitir a los clientes consultar servicios y precios, y reservar turnos online de forma rápida y sencilla.


1.2 Cliente Ideal (User Persona)


Edad aproximada y hábitos: Personas desde los 18 años en adelante que quieran consultar o sacar turnos desde la plataforma.


Necesidad principal: Sacar turnos de manera online.


1.3 Catálogo Inicial de Servicios


Servicio 1: Corte de pelo


Duración: 30 minutos.


Precio base: $20.000.


Servicio 2: Color y Lavado


Duración: 2 horas.


Precio base: $40.000.


Servicio 3: Tratamiento capilar


Duración: 1 hora.


Precio base: $25.000.
este es mi motor de turnos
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


2) Código Fuente del Motor Lógico (app.js): El bloque completo de código JavaScript generado y validado, incluyendo sus variables, condicionales y mensajes por consola.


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

3) Parágrafo de Auditoría Técnica Humana: Un párrafo de exactamente tres renglones redactado con tus palabras, donde expliques qué hace la estructura condicional if / else de tu código y de qué manera protege la caja o la operativa del negocio.

El if / else verifica qué servicio elige el cliente y se fija que sea una opción válida.
También comprueba si tiene suficiente dinero para pagar, si no le alcanza, le avisa cuánto le falta y, si le alcanza, calcula el vuelto.
Así se evitan errores al cobrar y se mantiene un mejor control de la caja del negocio.