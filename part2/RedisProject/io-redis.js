const Redis = require("ioredis") // redis client library for the nodejs

const redis = new Redis({
    host: "localhost",
})

async function ioRedisDemo() {
    try {
        await redis.set("key", "value")

        const getVal = await redis.get("key")

        console.log(getVal);

    } catch (error) {
        console.log(error);

    } finally {
        redis.quit()
    }
}

ioRedisDemo()