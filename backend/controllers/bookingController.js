import mongoose from "mongoose";
import Booking from "../models/bookingModel.js";
import Car from "../models/carModel.js";

import path from 'path';
import fs from 'fs';

const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
const BLOCKING_STATUSES = ["pending", "active", "upcoming"];

const tryParseJSON = (v) => {
    if(typeof v !== 'string') return v;
    try{ return JSON.parse(v); } catch { return v;}
} 

const buildCarSummery = (src = {}) => {
    const id = src.id?.toString?.() || src.id || null

    return {
    id,
    make: src.make,
    model: src.model || "",
    year: src.year ? Number(src.year) : null,
    dailyRate: src.dailyRate ? Number(src.dailyRate) : 0,
    seats: src.seats ? Number(src.seats) : 4,
    transmission: src.transmission,
    fuelType: src.fuelType,
    mileage: src.mileage ? Number(src.mileage) : 0,
    image: src.image || src.carImage || "",
  };
}

const deleteLocalFileIfPresent = (filePath) => {
    if(!filePath) return;
    const filename = filePath.replace(/^\/uploads\//, '');
    const full = path.join(UPLOADS_DIR,filename);
    fs.unlink(full,(err) => {if (err) console.warm('Failed to delete file:', full, err); });
}

    // create booking 

    export const createBooking = async (req ,res) => {
        const session = await mongoose.startSession();
        session.startTransaction();

        try{
            
         let { customer, email, phone, car, pickupDate, returnDate, amount, details, address, carImage } = req.body;

        } catch (error) {

        }

    }



