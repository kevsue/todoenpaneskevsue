let nombre = ["Pie de limón","Brownies", "Alfajores","Mousse","Magdalenas"];
let precio = [115, 35, 30, 115, 60];
let cantidad = [50, 50, 50, 50, 50];
let imagenes = ["pielimonPostres.jpeg","browniePostre.jpeg","alfajorePostre.jpeg","moussePostre.jpeg","magdalenaPostre.jpeg"];

let total = 0;
let mT = 0;
let cliente = prompt("Nombre para la factura");
let nit = Number(prompt("Ingrese NIT"));
let dir = prompt("Ingrese direccion para la entrega");

document.writeln("<br><p class='factura'>");
document.writeln(cliente + "<br>" + nit + "</br>" + dir + "<br><br>");
    do{
        op = Number(prompt("Que postre desea comprar: 1.Pie de limón 2.Brownies 3.Alfajores 4.Mousse 5.Magdalenas 6.Salir")); 
        switch(op){
            case 1:{
                mT = Number(prompt("Cuantos Pie de Limón desea agregar? Precio Q115"));
                document.writeln("Ha decidido comprar ",mT, " Pie de Limón Q.115 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 2:{
                mT = Number(prompt("Cuantos Brownies desea agregar? Precio Q35"));
                document.writeln("Ha decidido comprar ",mT, " Brownies Q.35 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 3:{
                mT = Number(prompt("Cuantos Alfajores desea agregar? Precio Q30"));
                document.writeln("Ha decidido comprar ",mT," Alfajores Q.30 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 4:{
                mT = Number(prompt("Cuantos Mousse desea agregar? Precio Q115"));
                document.writeln("Ha decidido comprar ",mT," Mousse Q.115 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;                        
            }
            case 5:{
                mT = Number(prompt("Cuantas Magdalenas desea agregar? Precio Q60"));
                document.writeln("Ha decidido comprar ",mT," Magdalenas Q.60 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;               
            }            
            default:{document.writeln("Ha decidido salir o a ingresado una opción no válida <br>")}
            } 
        } while(op<=5)
    if(total>=200){
        let totalDesc;
        totalDesc = (total*5)/100;
        total-=totalDesc;
        document.writeln("<br><b>Su total a pagar es de: <b>Q", total, "</b><br>Su descuento fue de: Q.", totalDesc);
    } else{
        document.writeln("<br><b>Su total a pagar es de: <b>Q.", total,"</b>");
    }
document.write("</p><br>")

// Filas con datos
for(let i = 0; i < cantidad.length; i++){
    document.write("<tr>");
    document.write("<td>" + nombre[i] + "</td>");
    document.write("<td>Q" + precio[i] + ".00</td>");
    document.write("<td>" + cantidad[i] + "</td>");
    document.write("<td><img src='/img/" + imagenes[i] + "' width='100'></td>");
    document.write("</tr>");
}


