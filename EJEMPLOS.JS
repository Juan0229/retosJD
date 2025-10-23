 // zona =  "Popayán"
/* sena =  adso */
console.log("sena");
console.log("Comercio");
console.log("   #");
console.log("  ###");
console.log(" #####");
console.log("#######");
console.log("   #  ");
//variables
var nombre = "Juan David";
let  casa = "ropa";
const PI = "3.14.16";

let cajaDeJuanD= "carro";
console.log("cajaDeJuanD");
/*
//errores de sistasis
let nombre = "David";
let c = "2562";
let csena = "adso"
let cajadeDavid = "casa";
let cajadeDavid1 = "moto";
*/

//lo que si se puede 
let cajadeDavid = "casa";
let cajadeDavid1 = "moto";
let Idusuario = 12345;
let Id_usuario = 12345;

//operaciones
/* + - * / % ++ -- */
let suma = 8+2;
console.log(suma);
let resta = 10-5;
console.log(resta);
let multiplicacion = 5 * 3;
console.log(multiplicacion);
let divicion = 20/3;
console.log(divicion);

//tipos de datos 
let nombre_persona = "Juan David"; //string
let fecha_reporte = new Date ("2025-10-16");//date
let pregunta = true ; // bolean 
let variable;//variable
let variable_nula = null ; //valor nulo

console.log(typeof 42); // Muestra: "number"
console.log(typeof "web"); // Muestra: "string"
console.log(typeof {}); // Muestra: "object"

// object
const aprendiz = {
    nombre: "Juan David",
    edad: 18,
    tipo_sede: "Centro",
    saludar: function() {
        console.log("Hola, mi nombre es " + this.nombre);
    }
};
console.log(aprendiz.nombre);
aprendiz.saludar();

//arreglos 
let frutas = ["manzana","pera","mango","uva"];
console.log(frutas);
console.log(frutas[4]);
let numeros = [10,20,30,40,50];