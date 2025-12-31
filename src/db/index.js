import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/attendence`
    );
    console.log(
      "DB connected successfully! host: ",
      connectionInstance.connection.host
    );
  } catch (error) {
    console.log("error connecting to the db ", error);
    process.exit(1);
  }
};
export default connectDB;
