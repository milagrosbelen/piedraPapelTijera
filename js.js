                                // Elementos Clave a Implementar 
//  · Variables Globales 
//  · Contadores de puntuación 
//  · Referencias a elementos DOM -

// VARIABLES GLOBALES 
let Jugador = 0;
let Computadora = 0;

// REFERENCIAS DDEL DOM
const piedra = document.getElementById("Piedra")
const papel = document.getElementById("Papel")
const tijera = document.getElementById("Tijera")
const j = document.getElementById("Jugador")
const C = document.getElementById("Computadora")
const mensaje = document.getElementById("Mensaje")
const reiniciar = document.getElementById("Reiniciar")

// FUNCION GENERAR ELECCION ALEATORIA A LA COMPUTADORA
function eleccionComputadora(){
    const opciones = ["piedra" , "papel", "tijera"];
    const random = Math.floor(Math.random() * 3)
    return opciones[random];
}


// FUNCION COMPARAR ELECCION Y ACTUALIZAR MARCADOR 

function Jugar(eleccionJugador){
    const eleccionPC = eleccionComputadora();


    if(eleccionJugador === eleccionPC){
        mensaje.textContent = `EMPATE 😐 Ambos eligieron ${eleccionJugador}`;
    }
    else if (
        eleccionJugador === "piedra" && eleccionPC === "tijera" ||
        eleccionJugador === "papel" && eleccionPC === "piedra"  ||
        eleccionJugador === "tijera" && eleccionPC === "papel"
    ){
        Jugador++;
        j.textContent = Jugador;
        mensaje.textContent = `GANASTE!🎉🎉${eleccionJugador} vence a ${eleccionPC}`
    }
    else {
        Computadora++;
        C.textContent = Computadora;
        mensaje.textContent = `PERDISTE 😥🙁 ${eleccionPC} vence a ${eleccionJugador}`
    }
}


// EVENTO PARA LOS BOTONES
piedra.addEventListener("click", ()=>  Jugar("piedra"))
papel.addEventListener("click", ()=>  Jugar("papel"))
tijera.addEventListener("click", ()=>  Jugar("tijera"))

// BOTONES DE REINICIO

reiniciar.addEventListener("click", ()=>{
    Jugador = 0;
    Computadora = 0;
    j.textContent = Jugador;
    C.textContent = Computadora;
    mensaje.textContent = "Haz tu eleccion!!"
})