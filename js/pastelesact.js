let nombre = ["Tres Leches","Selva Negra", "Fresas con Crema","Zanahoria","Tiramisú"];
let precio = [15, 20, 16, 14, 15];
let cantidad = [50, 50, 50, 50, 50];
let imagenes = ["treslechesPastel.jpeg","selvanegraPastel.jpeg","fresascremaPastel.jpeg","zanahoriaPastel.jpeg","tiramisuPastel.jpeg"];

let total = 0;
let mT = 0;
let cliente = prompt("Nombre para la factura");
let nit = Number(prompt("Ingrese NIT"));
let dir = prompt("Ingrese direccion para la entrega");

document.write("<br><p class='factura'>");
document.writeln(cliente + "<br>" + nit + "</br>" + dir + "<br><br>");
    do{
        op = Number(prompt("Que pastel desea comprar: 1.Tres Leches 2.Selva Negra 3.Fresas con Crema 4.Zanahoria 5.Tiramisú 6.Salir")); 
        switch(op){
            case 1:{
                mT = Number(prompt("Cuantas porciones de Tres Leches desea agregar? Precio Q15"));
                document.writeln("Ha decidido comprar ",mT, " porciones de Tres Leches Q.15 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 2:{
                mT = Number(prompt("Cuantas porciones de Selva Negra desea agregar? Precio Q20 "));
                document.writeln("Ha decidido comprar ",mT, " porciones de Selva Negra Q.20 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 3:{
                mT = Number(prompt("Cuantas porciones de Fresas con Crema desea agregar? Precio Q16"));
                document.writeln("Ha decidido comprar ",mT," porciones de Fresas con Crema Q.16 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 4:{
                mT = Number(prompt("Cuantas porciones de pastel de Zanahoria desea agregar? Precio Q14"));
                document.writeln("Ha decidido comprar ",mT," porciones de pastel de Zanahoria Q.14 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;                        
            }
            case 5:{
                mT = Number(prompt("Cuantas porciones de Tiramisú desea agregar? Precio Q15"));
                document.writeln("Ha decidido comprar ",mT," porciones de Tiramisú Q.15 <br>");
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
