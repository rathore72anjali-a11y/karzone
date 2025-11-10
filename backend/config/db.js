import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://rathore72anjali_db_user:anjali8989@cluster0.m3n8wf6.mongodb.net/CarRental')
    .then(() => console.log('DB Connected'))
}