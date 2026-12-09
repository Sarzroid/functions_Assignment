function costPerGb(price, gb){
    return price/gb;
}
const costPerGb1 = costPerGb(2500, 5);
const costPerGb2 = costPerGb(4000, 10);
if( costPerGb1 <costPerGb2){
    console.log( `The 5G bundle is Cheaper than N${costPerGb1} Per GB`);
}
else if( costPerGb2 < costPerGb1){
    console.log( `the 10Gb bundle is Cheaper: N${costPerGb2} Per GB`)
}
else{
    console.log( `Both data bundle costs the same per GB ${costPerGb1}`);
}