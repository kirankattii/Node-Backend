const express = require("express")
const socketIo = require("socket.io")
const http = require("http")



const app = express()

app.use(express.json())

const server = http.createServer(app)


// initiate socke io and attach this to http server
const io = socketIo(server)

app.use(express.static("public"))

const users = new Set();

io.on("connection",(socket)=>{
    console.log("A user is now connected");
    
    // handle users when they will join the chat
    socket.on("join",(userName)=>{
        users.add(userName)

        // broadcast to all users that new user has joined
        io.emit("userJoined",(userName))

        //send the updaed user list to all clients
        io.emit('userList',Array.from(users))


        
    })

    // handle incomming chat messages

    // handle user disconnection
    
})


server.listen(3000, () => {
    console.log("Server is eunning on port 300");
})