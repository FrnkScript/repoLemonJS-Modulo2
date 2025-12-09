import "./style.css";

console.log("Hello Typescript!");

/* Ejercicio Módulo 2. */

/*
    Precio total del ticket: 120 €

    Precio de las bebidas (que tú pagas): 18 €

    Amigos invitados: 6
 */

const totalCena = 120;
const bebidas = 18;
const numeroAmigos = 6;

const costeComida = totalCena - bebidas;    /* costeComida = 120 - 18 = 102 € */
const costePorPersona = costeComida / numeroAmigos; /* costePorPersona = 102 / 6 = 17 € */

console.log(`Cada comensal debe pagar ${costePorPersona}€`);