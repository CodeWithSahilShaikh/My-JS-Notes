  let obj1 ={}   // blank object

let obj = {
    name: "John",
    age: 30,
    city: "New York"
};

let aa="name";

obj.aa  // ham iss tarah se aa ko access nhi kr sakte. aise braket ke andr jo element hain unhe access kar skte hai only.

obj[aa]  // lekin ham iss tarah se access kr sakte hain.  output: John

// Nesting and Deep access

const user = {
    id: 1,
    name: "John",
    address: {
        street: "123 Main St",
        city: "New York",
        zip: "10001",
        location: {
            lat: 23.5,
            lng: 45.6
        }
    }
};


        // How to access lng?
console.log(user.address.location.lng);  // Output: 45.6

// 2nd way
let {lat, lng} = user.address.location;
console.log(lat);  // Output: 23.5
console.log(lng);  // Output: 45.6

// ab hme pura likne ki jarurat ni hai ham bss lng and lat likh kr kitni baar bhi access kar sakte hain.

// for in loop
for (let key in obj) {
    console.log(key + ": " + obj[key]);
}



// Object.keys() -> object ki sabhi keys ko array me dal deta hai.
console.log(Object.keys(obj));  // Output: ["name", "age", "city"]

// Object.values()
console.log(Object.values(obj));  // Output: ["John", 30, "New York"]

// Object.entries()
console.log(Object.entries(obj));  // Output: [["name", "John"], ["age", 30], ["city", "New York"]]


// Copying an object
const copy = Object.assign({}, obj);
console.log(copy);


// Deep Clone
// Nested object ko copy krne pr andr ka object ke refrence chla jata hai aur vo copy nhi hota. Iss problem ko solve krne ke liye ham Deep clone use krte hai.
let deepClone = JSON.parse(JSON.stringify(user));
// stringify pehle ise string me bdlta hai and then parse ise real form me lekr aata hai.


// Optional Chaining : If the property exists, return its value; otherwise, return undefined. It does not throw an error.
console.log(user?.address?.location?.lng);  // Output: 45.6


// Computed Properties: In JavaScript, you can use computed property names to define object properties dynamically using square brackets.
let role = "admin";
let userWithRole = {
    id: 1,
    name: "John",
    [role]: "John"
};