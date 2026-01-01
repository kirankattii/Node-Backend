const redis = require("redis")

const client = redis.createClient({
    host: "localhost",
    port: 6379
})


// event listeners

client.on("error", (error) => {
    console.log("Redis Client error occured", error);

})


async function testRedisConnection() {
    try {
        await client.connect()
        console.log("Connected to Redis");

        await client.set("name", "kiran")

        const extractValues = await client.get("name")

        console.log("extractValue", extractValues);

        const deleteCount = await client.del("name")
        console.log(deleteCount);

        const extractUpdateValue = await client.get("name")
        console.log(extractUpdateValue);

        await client.set("count", 100)
        const incrementCount = await client.incr("count")
        console.log(incrementCount);

        const decrementCount = await client.decr("count")
        console.log(decrementCount);



    } catch (error) {
        console.error(error);
    } finally {
        await client.quit()
    }
}

testRedisConnection()