const applyDiscount = (price, percent) => {
  const discount = price * (percent / 100);
  return price - discount;
};

console.log(applyDiscount(1000, 10)); 
