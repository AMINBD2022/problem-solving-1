
// Task-3:
// Write a function to count the number of vowels in a string.



function vowsNum (str) {
    let conVows = str.split("");    
    let vows = "aeiou".split("");

    count = 0;    
    for ( char of conVows){
        if(vows.includes(char)){
            count++;
        }
    }
    return count;
}

let result = vowsNum("Write a function to count the number of vowels in a string.");
console.log(result);
