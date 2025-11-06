function greet(name, callback){
    console.log("hello" + name);
    callback();
}
greet("Amit", function(){
    console.log("Have a nice day!");
});