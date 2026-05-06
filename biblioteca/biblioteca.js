const biblioteca=[]
const boton = document.getElementById("btnAgregar");


function crearObjeto(titulo,genero){
    const libro = {
    titulo: "",
    genero:"",
}
    libro.titulo=titulo;
    libro.genero=genero;
    return libro;
}
function agregarLibro(libro){

    biblioteca.push(libro)
}
function contarLibrosFiccion(coleccionLibros){
    let contadorFiccion = 0;

    for(let i = 0; i < coleccionLibros.length; i++){
        if(coleccionLibros[i].genero.toLowerCase()==="ficción"||coleccionLibros[i].genero.toLowerCase()==="ficcion"){
            contadorFiccion++;
        }
    }

    return contadorFiccion;
}
function mostrarCantidadFiccion(){

    let cantidadLibros=contarLibrosFiccion(biblioteca);
    document.getElementById("contadorFiccion").textContent=cantidadLibros;
}

boton.addEventListener("click",function(){

    const titulo=document.getElementById("titulo").value
    const genero=document.getElementById("genero").value
    const libro=crearObjeto(titulo,genero)
    agregarLibro(libro)
    mostrarCantidadFiccion();
    console.log(contarLibrosFiccion(biblioteca))
    console.log(biblioteca)
})