// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array.

// sample-input: numbers = [5,6,11,12,98, 5]

// find: 5

// output: 2


// sample-input:

// numbers = [5,6,11,12,98, 5]

// find: 25

// output: 0


let numbers = [5,6,11,12,98, 5];

let find = 5;
let result = 0;
for (let num of numbers){
    if (num === find){
       result++;
    } 
}
console.log(result);




let numbers2 = [5,6,11,12,98, 5] ;

let findNum = 25;
let findResult = 0;
for(let num2 of numbers2){
    if(num2 === findNum){
    findResult = findResult + num2;
    }

} console.log(findResult);



