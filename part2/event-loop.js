
const fs = require("fs")
const crypto = require("crypto")

console.log("1. Script Start");

setTimeout(() => {
    console.log("2. Settimeout 0s Callback (Macrotask)");
}, 0);

setTimeout(() => {
    console.log("3. Settimeout 0s Callback (Macrotask)");
}, 0);

setImmediate(()=>{
    console.log("4. SetImmediate Callback (Check)");
})

Promise.resolve().then(()=>{
    console.log("5. Promise Resolved (MicroTask)");
})


process.nextTick(()=>{
    console.log("6. Process.nextTick callback (microtask)");
})


fs.readFile(__filename,()=>{
    console.log("7. File Read Operation (I/O) Callback)");
})

crypto.pbkdf2("Secret","salt",10000,64, "sha512",(err,key)=>{
    if(err) throw err
    console.log("8. Pbkdf2  operation conpleted (CPU Intencive task)");
})

console.log("9. Script End");
