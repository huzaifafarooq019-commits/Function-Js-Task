// P1: Check Even or Odd
function checkEvenOdd (num){
    if(num % 2 === 0 ){
        console.log("Even");
    } else {
        console.log("Odd");
    }
}
checkEvenOdd(4);
checkEvenOdd(7);

// P2: Calculate Square
function Square (n){
    return n *n;
}
let result = Square(4);
console.log(result);

// P3: Print Table of a Number
function printTable (n){
    for(let i = 1; i <= 10; i++){
    console.log(n + " * " + i + " = " + (n * i))
}
}
printTable(2);

// P4: Find the Maximum of Two Numbers
function FindMax (a , b){
    if (a > b){
        return a;
    } else {
        return b;
    }
}
console.log(FindMax(10 , 20));

// P5: Check if Number Positive, Negative, or Zero
function CheckNumber (num){
    if(num > 0){
        console.log("Positive");
    }else if(num < 0){
        console.log("Negetive");
    }else {
        console.log("Zero");
    }
}
CheckNumber(6);
CheckNumber(-3);
CheckNumber(0);