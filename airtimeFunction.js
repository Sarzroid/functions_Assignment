
 function airtime(balance, minutes, rate) {
    const totalCallCost = minutes * rate;
    const remainingAirtime = balance - totalCallCost;
    console.log( ` The total Call Cost: ${ totalCallCost} at ${rate} minutes`);
    console.log( `The remainingAirtime Left is : ${remainingAirtime} from the  main Account Balance`);
    return remainingAirtime;
}
airtime(2000-500, 20, 15 );