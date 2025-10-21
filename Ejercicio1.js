// //1. Ejercicio 1

function crearMultiplicador(base) {
    return function(num){
        return base * num;
    }
}

console.log(crearMultiplicador(3)(5));


