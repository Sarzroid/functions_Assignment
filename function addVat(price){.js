
function addVat(price){
    
const discount = price * 10 /100;
const priceAfterDiscount = price - discount;
const vat = priceAfterDiscount * 7.5 / 100;
const finalPrice = priceAfterDiscount + vat;
console.log(`Discount:${discount} `);
console.log(`priceAfterDiscount: ${priceAfterDiscount}`);
console.log(`VAT: ${vat}`);
console.log(`finalPrice: ${finalPrice}`);

return finalPrice;

}
addVat(85000);