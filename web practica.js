//practica1.js - Código Javascript en archivo independiente
alert("Bienvenido a esta maravillosa web");
//practica2.js - Estructura directa y formatos de salto de linea document.write("Cabecera del <br> documento");
alert("Aceptar los terminos y condiciones");
// practica3.js - Declaración de variables y tipos de datos
var edad = 17; // Variable numérica (sin comillas)
var saludo = "Tengo 17 años"; //Variable de texto /String(con comillas)
var esEstdudiante = true; // Variable booleana (true or false)
document.write(saludo);
// practica4.js - Operaciones aritméticas y concatenación de cadenas
var precioProducto = 16;
var cantidadComprada = 3;
var costeTotal =precioProducto * cantidadComprada

var resumen = "El coste total de su compra es:" + costeTotal +"euros";
document.write(resumen);
//practica5.js - Captura de datos del usuario mediante prompt
var nombreUsuario = prompt("Por favor,introduce tu nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web," + nombreUsuario;

document.write(mensajeBienvenida);

// practica6.js - Generacion de números aleatorios enteros entre 0 y 10
var numeroAleatorio = Math.round(Math.random() * 10)
var resultadoTextual = "El número aleatorio generado es: " + numeroAleatorio;

document.write(resultadoTextual);

//practica7.js -Estructura condicional if/else
var edadUsuario = parseInt(prompt("Dime tu edad"));

if (edadUsuario >=18) {
    document.write("Acesso concedido: Eres mayor de edad.");
} else {
    document.write("Acceso restringido: Eres menor de edad");
}
//practica8.js - Generacion de listas dinamicas con bucle while
var contador = 1;

while (contador <=0) {
    document.write("Elemento número" + contador + "<br>");
    contador = contador + 1; // Incremento de la variable contador
}

// practica9.js - Definición de funcion ejecutada por evento onlick function ejecutarMensaje() 
{
    alert("¡Estupendo! La página ha cargado correctamente.");
}

 