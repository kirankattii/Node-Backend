// streams are alos object it will let the read the data from the file 
// four types = Readable, Writeable, Duplex(Both read and write), transform(slib streams)


const fs = require("fs")
const zlib = require("zlib")
const crypto = require("crypto")
const { Transform } = require("stream")

class EncryptStream extends Transform{
    constructor(key,vector){
        super()
        this.key = key
        this.vector = vector
    }

    __transform(chunk,encoding,callback){
        
    }
    
}