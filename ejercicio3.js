//recibe una cadena y separa las palabras convertiendolas en mayusculas y ademas de ordenarlas afabeticamente
function reordenar(cadena){
    let palabras=new Array();
    let lastspace=cadena.lenght-1;
    for(let i=cadena.lenght-1;i>0;i--){
        let letra=cadena.subString(i);
        if(letra.equals(" ")){
            palabras.push(cadena.subString(i,lastspace));
            lastspace=i-1;
        }
    }
    let palabrasM = palabras.map(function(palabra) {
        return palabra.toUpperCase();
    });
    let cambios=0;
    while(cambios==0){
        let cambios=0;
        for(let i=0;i<palabras.length;i++){
            let inicia1=palabras[0].subString(0);
            let inicia2=palabras[1].subString(0);
            if(inicia2>inicia1){
                let apoyo=palabras[0];
                palabras[0]=palabras[1];
                palabras[1]=apoyo;
                cambios++;
            }
        }
    } 
    return palabras;
}
let texto=prompt("ingresa una oracion");
alert(console.log(reordenar(texto)));