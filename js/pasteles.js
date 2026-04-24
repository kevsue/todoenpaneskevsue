let nombre = ["Tres Leches","Selva Negra", "Fresas con Crema","Zanahoria","Tiramisú"];
let precio = [15, 20, 16, 14, 15];
let cantidad = [50, 50, 50, 50, 50];
let imagenes = ["treslechesPastel.jpeg","selvanegraPastel.jpeg","fresascremaPastel.jpeg","zanahoriaPastel.jpeg","tiramisuPastel.jpeg"];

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



