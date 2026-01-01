const cors = require("cors")

const configureCors = () => {
    return cors({
        // origin -> this will tell that which origin you want that can allow/access to use 
        origin: (origin, callback) => {
            const allowedOrigins = [
                "http://localhost:3000", // local dev
                "http://yourcustomdomain.com" // production dev
            ]
            if (!origin || allowedOrigins.indexOf(origin) !== -1) {
                callback(null, true) // giving permission so that req can be allowed
            } else {
                callback(new Error("Not allowed by cors"))
            }
        },
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Accept-Version"
        ],
        exposedHeaders: ["X-Total-Count", "Content-Range"],
        credentials: true, // enable support cookies
        preflightContinue:false ,
        maxAge:600, // cache pre flight respnce for 10 min (600 sec)-> avoid sending option request multiple times
        optionsSuccessStatus:204
    })
}

module.exports = {configureCors}