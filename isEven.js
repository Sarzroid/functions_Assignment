function isEven(number) {
    if (number %2 ===0){
        console.log( `The number ${number} you enter is Even`);
        return true;
    }
    console.log(`the number ${number} you enter is odd number`);
    return false;
}
console.log(isEven(10));