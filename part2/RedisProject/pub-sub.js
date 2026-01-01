//pub sub  -  messaging pattern
// -> publisher -> send message -> channel-> subscriber will consume the message

const redis = require('redis')

const client = redis.createClient({
    host: "localhost",
    port: 6379
})


// event listeners
client.on("error", (error) => {
    console.log("Redis Client error occured", error);
})


async function testAdditionalFeatures() {
    try {
        await client.connect()

        // const subscriber = client.duplicate() // create a new client -> shares the same connection

        // await subscriber.connect() // connect to redis server for the subecribed

        // await subscriber.subscribe("dummy-channel", (message, channel) => {
        //     console.log(`recived message from ${channel}:${message}`);
        // })

        // publish the message to the dummy channel

        // await client.publish("dummy-channel", "some dummy data from publisher")

        // await client.publish("dummy-channel", "some new message again from publisher")

        // await new Promise((resolve) => setTimeout(resolve, 1000))

        // await subscriber.unsubscribe("dummy-channel")

        // await subscriber.quit() // close the subscriber


        // piplinings (sending multiple cmds to redis server in a batch) and transations (allow multiple cmds exicuted in a single unit of work)

        // const multi = client.multi()


        // multi.set("key-transactions1", "value1")
        // multi.set("key-transactions2", "value2")

        // multi.get("key-transactions1")
        // multi.get("key-transactions2")

        // const results = await multi.exec()
        // console.log(results);


        // const pipline = client.multi()
        // multi.set("key-pipline1", "value1")
        // multi.set("key-pipline2", "value2")
        // multi.get("key-pipline1")
        // multi.get("key-pipline2")

        // const piplineResults = await pipline.exec()
        // console.log(piplineResults);


        // // batch operarions
        // const pipline1 = client.multi()
        // for (let i = 0; i < 1000; i++) {
        //     pipline.set(`user:${i}:action`, `Action ${i}`)
        // }

        // await pipline1.exe()

        // const dummyExample = client.multi()
        // multi.decrBy('accound:1234:balance', 100)
        // multi.incrBy('accound:0000:balance', 100)

        // const finalResults = await multi.exec()


        console.log("Performance Test");

        console.log("Without Piplining");
        

        for(let i=0;i<1000;i++){
            await client.set(`user${i}`,`user_value${i}`)
        }
        
        console.timeEnd("without Pipline");

        console.time("With Pipline ");
        const bigPipline = client.multi()


        for(let i=0;i<1000;i++){
            bigPipline.set(`user$_pipline_key{i}`,`user_pipline_value${i}`)
        }

        await bigPipline.exec()

        console.timeEnd("With Pipline ");
        
        

    } catch (error) {
        console.log(error);
    } finally {
        await client.quit()
    }
}


testAdditionalFeatures()