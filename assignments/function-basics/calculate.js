function calculate(num1, num2, operation){
    if(operation === "add"){
        return num1 + num2;
    }else if(operation === "subtraction"){
        return num1 - num2;
    }else if(operation === "multiply"){
        return num1 * num2;
    }else{
        return "Invalid operation"
    }
}
console.log("Add:",calculate(10,5,"add"));
console.log("subtraction:",calculate(10,5,"subtraction"));
console.log("multiply:",calculate(10,5,"multiply"));
console.log("Invalid operation:",calculate(10,5,"divide"));

