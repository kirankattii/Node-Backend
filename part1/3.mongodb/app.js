const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://swati123:72gOPB0aybeKvE2j@cluster0.pg0vk2p.mongodb.net/part1").then(() => {
    console.log("Mongo DB connected Successfully");
}).catch(e => console.log(e))


const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    isActive: Boolean,
    tags: [String],
    createdAt: { type: Date, default: Date.now }
})


// create a user modal

const User = mongoose.model("User", userSchema)

async function runQueryExamples() {
    try {
        // create a new document
        // const newUser = await User.create({
        //     name: "ram Deo",
        //     email: "ram@ghnmail.com",
        //     age: 30,
        //     isActive: false,
        //     tags: ["man"],
        // })

        // const newUser = new User({
        //     name: "King katti",
        //     email: "King@gmail.com",
        //     age: 24,
        //     isActive: true,
        //     tags: ["dev", "Designer", "man"],
        // })

        // await newUser.save()

        // console.log("created new user", newUser);


        // const allUsers = await User.find({})
        // console.log(allUsers);



        // const getUserActiveFalse = await User.find({
        //     isActive:false
        // })

        // console.log(getUserActiveFalse);

        // const newUser = await User.create({
        //     name: "John Deo",
        //     email: "jo@ghnmail.com",
        //     age: 30,
        //     isActive: false,
        //     tags: ["man"],
        // })


        // const getIsActiveTrueFirst = await User.findOne({isActive:false})

        // console.log(getIsActiveTrueFirst);


        // get by id
        // const getByid = await User.findById("692c86ed556c3ea9b14a2c96")
        // console.log("get by id",getByid);

        // const selectedFields = await User.find().select("name email")
        // console.log(selectedFields)


        // const numberOfUsers = await User.length
        // console.log(numberOfUsers);


        // const limitedUser =await User.find().limit(1).skip(1)
        // console.log(limitedUser);


        // const sortByAge = User.find().sort({ age: 1 })
        // console.log(sortByAge);

        // const countDoc =await User.find().countDocuments({ isActive: true })
        // console.log(countDoc);

        // const deleteUser = await User.findByIdAndDelete("692c8bce55ad2cdad8ce5749")
        // console.log(deleteUser);


        const updateUser = await User.findByIdAndUpdate("692c8bbd8234b30c18153970", {
            $set: { age: 3000 }, $push: { tags: "Updated" }
        },{new:true})

        console.log("updateUser",updateUser);
        

    } catch (error) {
        console.log("Error ->", error);
    } finally {
        await mongoose.connection.close()
    }
}
runQueryExamples()