// if else else if
// switch case
// early return pattern

// if else else if:
// if (condition1) {
//     // code block
// } else if (condition2) {
//     // code block
// } else {
//     // code block
// }


// switch case:
// switch (expression) {
//     case value1:
//         // code block
//         break;
//     case value2:
//         // code block
//         break;
//     default:
//         // code block
// }

// early return pattern:
// function example(input) {
//     if (input < 0) {
//         return "Negative";
//     }
//     if (input === 0) {
//         return "Zero";
//     }
//     return "Positive";
// }


// Rock-Paper-Scissors Logic:

function rps(user, computer) {
    if (user === computer) return "draw";
    if (user === "rock" && computer === "scissors") return "user";
    if (user === "scissors" && computer === "paper") return "user";
    if (user === "paper" && computer === "rock") return "user";
    return "computer";
}

console.log(rps("rock", "scissors"));