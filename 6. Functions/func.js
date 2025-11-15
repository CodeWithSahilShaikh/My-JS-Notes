function discountCalculator(discount) {
    return function(price) {
        return price - price * (discount/100);
    };
}


let ten = discountCalculator(10);
let twenty = discountCalculator(20);

console.log("Discounted Price (10%):", ten(100));
console.log("Discounted Price (20%):", twenty(100));   