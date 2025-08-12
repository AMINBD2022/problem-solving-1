// Task-4:
// Write a function to find the longest word in a given string.

// sample-input: I am learning Programming to become a programmer

// sample-output: Programming

function longerFunc (str) {
    let toArr = str.split(" ");    
    let findedNumber = "";
    for (word of toArr){
        if (word.length > findedNumber.length){
            findedNumber = word;
        }
    }
    return findedNumber;
}

let str = "I am learning Programming to become a programmer.";
let result = longerFunc(str);
console.log(result);
