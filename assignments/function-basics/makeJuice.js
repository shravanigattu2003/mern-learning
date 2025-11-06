function makeJuice(fruit1,fruit2,liquid){
    let juice;
    juice=fruit1;
    juice=juice+ " "+fruit2;
    juice=juice+ " "+liquid;
    return juice;
}
let juice=makeJuice("Apple","Banana","Milk")
console.log(juice);