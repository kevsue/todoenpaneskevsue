let nombre = ["Concha","Pan Francés", "Champurrada","Cubilete","Hojaldre"];
let precio = [10, 2, 8, 5, 15];
let cantidad = [50, 50, 50, 50, 50];
let imagenes = ["conchaPanes.jpeg","francesPanes.jpeg","champurradasPanes.jpg","cubiletePanes.jpg","hojaldrePanes.webp"];

/*let tabla = document.getElementById("tablaDatos");

for(let i = 0; i < cantidad.length; i++){
    let fila = "<tr>";
    fila += "<td>" + nombre[i] + "</td>";
    fila += "<td>Q" + precio[i] + ".00</td>";
    fila += "<td>" + cantidad[i] + "</td>";
    fila += "<td><img src='/img/" + imagenes[i] + "'></td>";
    fila += "</tr>";

    tabla.innerHTML += fila;
}*/


// Filas con datos
for(let i = 0; i < cantidad.length; i++){
    document.write("<tr>");
    document.write("<td>" + nombre[i] + "</td>");
    document.write("<td>Q" + precio[i] + ".00</td>");
    document.write("<td>" + cantidad[i] + "</td>");
    document.write("<td><img src='/img/" + imagenes[i] + "' width='100'></td>");
    document.write("</tr>");
}



