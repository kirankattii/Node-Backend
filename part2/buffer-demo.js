// buffers are object that will help us to handle binary data

// file system operation, cryptography, image processing


const bufferOne = Buffer.alloc(10)  // alocate a buffer of 10 bytes
console.log(bufferOne);

const bufferFromString = Buffer.from("Kiran")
console.log(bufferFromString);

const bufferFromArrayOfIntegers = Buffer.from([1,2,3,4,5,0])
console.log(bufferFromArrayOfIntegers);

bufferOne.write("Node Js kiran")
console.log("After wiriting nodejs to bufferOne ",bufferOne.toString());

