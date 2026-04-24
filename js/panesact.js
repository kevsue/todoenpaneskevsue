let nombre = ["Concha","Pan Francés", "Champurrada","Cubilete","Hojaldre"];
let precio = [10, 2, 8, 5, 15];
let cantidad = [50, 50, 50, 50, 50];
let imagenes = ["conchaPanes.jpeg","francesPanes.jpeg","champurradasPanes.jpg","cubiletePanes.jpg","hojaldrePanes.webp"];

let total = 0;
let mT = 0;
let cliente = prompt("Nombre para la factura");
let nit = Number(prompt("Ingrese NIT"));
let dir = prompt("Ingrese direccion para la entrega");

document.write("<br><p class='factura'>")
document.writeln(cliente + "<br>" + nit + "</br>" + dir + "<br><br>");
    do{
        op = Number(prompt("Que pan desea comprar: 1.Concha 2.Pan Francés 3.Champurrada 4.Cubilete 5.Hojaldre 6.Salir")); 
        switch(op){
            case 1:{
                mT = Number(prompt("Cuantas Conchas desea agregar? Precio Q10"));
                document.writeln("Ha decidido comprar ",mT, " Conchas Q.10 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 2:{
                mT = Number(prompt("Cuanto Pan Francés desea agregar? Precio Q2 "));
                document.writeln("Ha decidido comprar ",mT, " tiras de Pan Francés Q.2 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 3:{
                mT = Number(prompt("Cuantas Champurradas desea agregar? Precio Q8"));
                document.writeln("Ha decidido comprar ",mT," Champurradas Q.8 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;
            }
            case 4:{
                mT = Number(prompt("Cuantos Cubiletes desea agregar? Precio Q5"));
                document.writeln("Ha decidido comprar ",mT," Cubiletes Q.5 <br>");
                cantidad[op-1]-=mT;
                mT*=precio[op-1];
                total+=mT;
                break;               
            }
            case 5:{
                mT = Number(prompt("Cuantos Hojaldres desea agregar? Precio Q15"));
                document.writeln("Ha decidido comprar ",mT," Hojaldres Q.15 <br>");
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
