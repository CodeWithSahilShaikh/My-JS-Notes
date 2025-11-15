let count = 0;
const int = setInterval(() => {
    if (count < 10) {
        count++;
        console.log(count);
    } else {
        // console.log("still chal raha hai");  // ye 10 ke baad bhi chl rha hota hai ise fix krne ke liye ham
        clearInterval(int);  // ye krte hai (isne int ko rok diya)
        console.log("finished");
    
    }
}, 500);