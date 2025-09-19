
let numeroSecreto = 0;
let intentos = 0;
let listaDeNumeros=[];
let maximo=2;



function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado=Math.floor(Math.random()*maximo)+1;
    console.log(numeroGenerado);
    console.log(listaDeNumeros);
    if(listaDeNumeros.length==maximo){
    asignarTextoElemento("p","ya no quedan mas numeros sorteados");
    }else
    
        if(listaDeNumeros.includes(numeroGenerado)){
        return generarNumeroSecreto();
        
        }else{
            listaDeNumeros.push(numeroGenerado);
            return numeroGenerado;
        }
        
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${maximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}

condicionesIniciales();
//Crea una lista vacía llamada "listaGenerica".//
let listaGenerica=[];
//Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
let lenguagesDeProgramacion=['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

//Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.//
lenguagesDeProgramacion.push('Java', 'Ruby' , 'GoLang');

//Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.//
function todosLosElementos() {
    for(let i=0;i< lenguagesDeProgramacion.length;i++){
        console.log(lenguagesDeProgramacion[i])
    }
        
}

/*Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.*/
function todosLosElementos() {
    for(let i=lenguagesDeProgramacion.length-1;i >= 0;i--){
        console.log(lenguagesDeProgramacion[i])
    }
        
}
todosLosElementos();
//Crea una función que calcule el promedio de los elementos en una lista de números//
//1lista//
let listaNumeros=["6","3","23"];
//funcion//
function promedio(params) {
    let suma=Number(listaNumeros[0])+Number(listaNumeros[1])+Number(listaNumeros[2])
    let dividir=suma/listaNumeros.length;
    let resultado=dividir;
    console.log(suma);
    console.log(dividir.toFixed(2))
    console.log(resultado.toFixed(2))
}
promedio();
//Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.//
let listaPequeñoYGrande=["3","78","43","67","98"];
let pequeño=0;
let grande=0;
function numeroGrandePequeño(params) {
    pequeño=Math.min(...listaPequeñoYGrande.map(Number))
    console.log(pequeño)
    grande=Math.max(...listaPequeñoYGrande.map(Number))
    console.log(grande)
} 
numeroGrandePequeño();
//Crea una función que devuelva la suma de todos los elementos en una lista.//
let listaDeSumas=["3","78","43","67","98"];
function sumaDeLista() {
    let sumas=Number(listaDeSumas[0])+Number(listaDeSumas[1])+Number(listaDeSumas[2])+Number(listaDeSumas[3])+Number(listaDeSumas[4])
    console.log(sumas)
    return sumas;
}
sumaDeLista();
/*Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.*/
let lista=["3","78","43","67","98"];
function posicion(lista,elementos) {
    for(let e=0; e<lista.length; e++)
        if(lista[e]==elementos){
            return e;
        }else{
            return -1;
        }
    }
    console.log(posicion(lista,"3"));
    console.log(posicion(lista,"10"));
    /*Crea una función que reciba dos lis  de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.*/
    let listas=["3","78","43","67","98"];
    let lista2=["1","97","5","56","9"];    
    let nuevaLista=[];
function sumaDeDosListas(listaA,listaB){ 
    for(let s=0;s<listas.length; s++)
    nuevaLista.push(Number(listaA[s])+Number(listaB[s])) 
    return nuevaLista;
    }
    let resultadoB=sumaDeDosListas(listas,lista2)
    console.log(resultadoB)
    /*Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.*/
    let lista5=["1","97","5","56","9"];    
    let nuevaListas=[];
function sumaDeListas(listaC){ 
    for(let h=0;h<lista5.length; h++)
    nuevaListas.push(Number(listaC[h])**2)
    return nuevaListas;
    }
    let resultadoC=sumaDeListas(lista5)
    console.log(resultadoC)