let tm = setTimeout(function () {
    console.log ("Hello")
}, 4000)


let er = setInterval(function () {
    console.log ("hey")
}, 4000)


// note : SetTimeout is used to execute a function once after a delay
// note : SetInterval is used to repeatedly execute a function at specified intervals


clearInterval (er); // This will stop the interval from running
clearTimeout (tm); // This will stop the timeout from running