function cookRice(callback){
    console.log("Cooking rice....");
    setTimeout(() => {
        console.log("Rice is Ready");
        callback();
    }, 2000);
}
function eatRice(){
    console.log("Eating now!");
}
cookRice(eatRice);