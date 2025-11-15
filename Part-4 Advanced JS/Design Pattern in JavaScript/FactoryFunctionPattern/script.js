// ## Topic - "Factory function Pattern"

// # EK function banate ho jo objects create karta hai (factory = object banane ki machine)

// Factory function pattern ek aisa design pattern hai jisme hum ek simple function likhte hai jo naye objects banakar return karta hai, bina class ya keyword use kiye.

// Is pattern ka main idea hai -> object creation ko ek function ke through control karna.

// Har baar jab tum factory function call karte ho, tumhe ek naya object milta hai jisme apne methods aur (agr chaho to) private data ho sakta hai.

// Yeh pattern specially useful hai jab tumhe ek hi type ke bohot saare objects chahiye jaise users, products, tasks, etc.


function createProduct(name, price) {
    let stock = 10;
    return {
        name,
        price,
        checkStock() {
            console.log(stock);
        },
        buy(qty) {
            if (qty <= stock) {
                stock -= qty;
                console.log(`${qty} peices booked - ${stock} pieces left.`);
            } else {
                console.error(`We only have ${stock} pieces left.`);
            }
        },
        refill(qty) {
            stock += qty;
            console.log(`refilled the stock - ${stock} pieces now.`);
        },
    };
}

let iphone = createProduct("iphone", 70000);
iphone.buy(6);

let kitkat = createProduct("kitkat", 10);

// Note - ye kaam ham class & constructor ki help se krte the but yaha pr bina class and constructor ke kr pa rhe hai.