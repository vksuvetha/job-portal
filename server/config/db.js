import mongoose from "mongoose";


//function to connect to the MongoDB database
const connectDB = async()=>{

    mongoose.connection.on('connected',() => console.log('Database Connected'))
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
    await mongoose.connect(`${process.env.MONGODB_URI}/jobportal`);


    //await mongoose.connect(`${process.env.MONGODB_URI}/JobPortal`)
    //await mongoose.connect(`${process.env.MONGODB_URI}/jobportal?retryWrites=true&w=majority`);
<<<<<<< HEAD
=======

<<<<<<< HEAD
    await mongoose.connect(`${process.env.MONGODB_URI}/JobPortal`)
>>>>>>> 336f526 (First Commit)
=======
    //await mongoose.connect(`${process.env.MONGODB_URI}/JobPortal`)
    await mongoose.connect(`${process.env.MONGODB_URI}/JobPortal?retryWrites=true&w=majority`);
>>>>>>> be47279 (Initial commit)
=======
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
}

export default connectDB 