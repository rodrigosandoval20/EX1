/*  
    Sandoval Benites Rodrigo Alessandro
    20235225
*/

function generartabla(){
    //Matriz donde se guardan los numero
    //cuando es let la variable es local
    //cuando es var la variable es global
    let Matriz = []
    //para obtener el valor se tiene que poner el .value, sino regresa el nodo
    let numero = document.getElementById("numero").value ;

    if(numero == ''){
        alert("Debe ingresar las dimensiones de la tabla");
        //este return sirve para salir del js        
        return;
    }

    //Generar los numeros del cuadrado
    let hasta = numero * numero;
    for(let i = 1; i <= hasta; i++){
        Matriz.push(i);
    }

    //Desordenar la matriz
    matriz = desordenarArray(Matriz);

    //Manejar los Colores
    let colorBorde = ''
    let colorContenido = ''
    //que selecciono el usuario
    let seleccion = document.querySelector('input[name ="rcolor"]:checked').value
    if(seleccion == 'A'){
        //aleatorio
        colorBorde = coloraleatorio();
        colorContenido = coloraleatorio();
    }else{
        colorBorde = document.getElementById("bcolor").value
        colorContenido = document.getElementById("ccolor").value
    }
    
    //Mostrar la Tabla
    let tabla = document.createElement("table");
    //Crear las filas
    for(let i = 0; i < numero ; i++){
        let file = document.createElement("tr");
        //Crear Columnas
        for(let j = 0; j< numero;j++){
            let celda = document.createElement("td");
            let indice = i * numero + j;
            celda.textContent = Matriz[indice];

            //colocar los estilos ala celda
            celda.style.border = "2px solid" + colorBorde
            celda.style.backgroundColor = colorContenido;

            file.appendChild(celda)
        }
        tabla.appendChild(file)
    }


    //Colgarlo en el DOM para que se vea
    let contenido = document.getElementById("rpta");
    //Limpiar el valor anterior
    contenido.innerHTML = ''

    contenido.appendChild(tabla);


}

function coloraleatorio(){
    //el color se genera usando RGB (r,g,b)
    let r = Math.floor(Math.random()*256)
    let g = Math.floor(Math.random()*256)
    let b = Math.floor(Math.random()*256)
    //Comillas indefinidas alt + 96
    return `regb(${r}, ${g},${b})`
}


//Algoritmo de Fisher-Yares es equivalente a Python shuffle
function desordenarArray( arr ){
    for(let i = arr.length - 1 ; i > 0 ;i--){
        let j = Math.floor(Math.random()*(i+1));
        //Intercambiar posciciones
        [arr[i], arr[j]] = [arr[j],arr[i]];
    } 
    return arr;
}












