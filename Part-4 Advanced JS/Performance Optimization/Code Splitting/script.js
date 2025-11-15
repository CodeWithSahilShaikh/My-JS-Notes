const btn = document.querySelector("button");

btn.addEventListener("click", async function() {
   let heavy = await import("./heavy.js");                                   // See import krne pr time lg skta hai isliye ye asynchoous hota hai, agr hm chahte hai ki pehle import ho and then aage ka code chle toh iske liye hme async wait use krna hooga.

   heavy.veryHeavy();

})

// ISE HAM KEHTE HAI CODE SPLITTING, HMNE CODE KO ALG ALG FILE ME SPLIT KR DIYA AUR CODE KO JB HI LOAD KIYA JB HME USKI JRURT HAI.