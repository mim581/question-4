let numbers = [10, 20, 30, 40, 50];
function checkNumbers(number){
    let sum = 0;
    for(let i = 0; i<number.length; i++){
        sum += number[i];
    }
    return sum;
}
console.log("sum:", checkNumbers(numbers));
