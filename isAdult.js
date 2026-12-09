function isAdult(age){
    if(age >= 18){
        console.log(` ${age}  Years old yes you are an Adult `);
        return true;
 

    }
       console.log(` ${age} Years, ayyah Sorry! You are too young`);
    return false;

}
console.log (isAdult(10));