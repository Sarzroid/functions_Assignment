

const transferFee = (amount) => {
  if (amount <= 5000) {
    return 10;
  } else if (amount <= 50000) {
    return 25;
  } else {
    return 50;
  }
};


const isRushHour = (hour) => {
  return (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
};

console.log(transferFee(4000));      

console.log(isRushHour(8));          
console.log(isRushHour(14));         
