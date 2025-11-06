function washClothes(callback){
    console.log("Washing cloths...");
    setTimeout(()=>{
        console.log("Done Washing!");
        callback();
    },3000)
}
function dryClothes() {
    console.log("Drying clothes...")
}
washClothes(dryClothes);