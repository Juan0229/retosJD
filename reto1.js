//reto 1
let j = prompt("ingrese el valor de j");
let n = prompt("ingrese el valor de n");
let operacion = prompt ("ingrese la operacion (+, -, *, /, %)");
let resultado = eval (j+ operacion +n);
console.log("el resultado de la operacion fue " + resultado);

//reto 2
function promedio(notas) {
let suma = 0;
for (let i = 0; i < 5; i++) { 
suma += notas[i];
}
return suma / 5;
}

let notas = [];
for (let i = 0; i < 5; i++) notas[i] = +prompt("Nota " + (i + 1) + ":");

alert("El promedio es: " + promedio(notas));



//reto 3
const estudiante = {
nombre: prompt("Ingrese el nombre del estudiante:"),
edad: prompt("Ingrese la edad del estudiante:"),
materias: [
prompt("Ingrese la primera materia:"),
prompt("Ingrese la segunda materia:"),
prompt("Ingrese la tercera materia:")],

mostrarInfo: function() {
console.log("Nombre: " + this.nombre);
console.log("Edad: " + this.edad);
console.log("Materias: " + this.materias);
}
};
estudiante.mostrarInfo();

//Reto 4: mayor y menor:
let nu1 = prompt("Ingrese 1 numero:");
let nu2 = prompt("Ingrese 2 numero:");
let nu3 = prompt("Ingrese 3 numero:");
let nu4 = prompt("Ingrese 4 numero:");
let nu5 = prompt("Ingrese 5 numero:");
function mayorYMenor(num) {
let mayor = num[0];
let menor = num[0];
for (let i = 1; i < 5; i++) {
if (num[i] > mayor) {
mayor = num[i];
}
if (num[i] < menor) {
menor = num[i];
}
}
return { mayor: mayor, menor: menor };
}
const resul = mayorYMenor([nu1, nu2, nu3, nu4, nu5]);
console.log("El número mayor es: " + resul.mayor);
console.log("El número menor es: " + resul.menor);

//Reto 5: ingreso de datos
const usuario = {
nombre: prompt("Ingrese su nombre:"),
edad: prompt("Ingrese su edad:"),
telefono: prompt("Ingrese su teléfono:"),
peso: prompt("Ingrese su peso (kg):"),
mostrarInfo: function() {
console.log("Nombre: " + this.nombre);
console.log("Edad: " + this.edad);
console.log("Teléfono: " + this.telefono);
console.log("Peso: " + this.peso + " kg");
}
};
usuario.mostrarInfo();

/*Conversión Implícita
Ejercicio 1: Concatenación automática
Copia y ejecuta este código, luego explica por qué sucede lo que ves:*/

let a = "10" + 5;
console.log(a);
console.log(typeof a);

/*Preguntas:
¿Cuál fue el resultado?
fUE 105
¿Qué tipo de dato tiene la variable a?
string
¿Por qué crees que ocurrió esta conversión?
-Porque el + une valores como texto cuando uno de ellos es una cadena ("10"), así que convierte el número 5 en texto y los concatena.
Ejercicio 2: Operaciones aritméticas mixtas*/
let b = "20" - 5;
let c = "10" * "2";
let d = "50" / "5";

/*Preguntas:
¿Qué tipo de dato son b, c y d?
-son de tipo number.
¿Por qué no se comporta igual que el operador +?
-porque los operadores -, * y / convierten automáticamente las cadenas a números, mientras que + puede concatenar texto.

Ejercicio 3: Comparaciones*/
console.log(5 == "5");   // ?
console.log(5 === "5");  // ?
console.log(false == 0); // ?
console.log(false === 0);// ?

/*Preguntas:
¿Qué diferencia hay entre == y ===?
== compara los valores sin importar el tipo.
=== compara valor y tipo de dato.

¿Cuál consideras más seguro usar en tus programas?
considero que es mejor utilizar este === para evitar errores de conversiones.

Conversión Explícita
Ejercicio 4: De cadena a número
Convierte manualmente los siguientes valores a número:*/
let x = "123";
let y = "45.6";
let z = "Hola";
console.log(Number(x));
console.log(parseInt(y));
console.log(parseFloat(y));
console.log(Number(z));

/*Preguntas:
¿Qué ocurre con "Hola"?
¿Qué diferencias notas entre Number() y parseInt()?
- lo que ocurre es que no se puede convertir a tipo numero
- la diferencia es que el number convierte todo el valor
 mientras que el parseInt solo toma los numeros enteros.
 

Ejercicio 5: De número a cadena*/
let num = 250;
console.log(String(num));
console.log(num.toString());

/*Pregunta:
¿Ambos métodos producen el mismo resultado?
si, ya que ambos convierten el numero en texto
lo unico diferente seria que String funciona con cualquier valor.
*/