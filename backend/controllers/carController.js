import Car from "../models/carModel.js";
import path from 'path'
import fs from 'fs'

export const createCar = async(req, res, next)=>{
    try {
         const {
      make, model,  dailyRate,  category, description,
      year, color, seats, transmission, fuelType, mileage, status
    } = req.body;

    if(!make || !model || !dailyRate){
        return res.status(400).json({
            message :'make, model and dailyRate are required.'
        })
    }
    let imageFilename = req.body.image || '';
    if(req.file)
    {
        imageFilename = req.file.filename
    }
    // SAVING TO DB
    const car = new Car({
      make,
      model,
      year: year ? Number(year) : undefined,
      color: color || '',
      category: category || 'Sedan',
      seats: seats ? Number(seats) : 4,
      transmission: transmission || 'Automatic',
      fuelType: fuelType || 'Gasoline',
      mileage: mileage ? Number(mileage) : 0,
      dailyRate: Number(dailyRate),
      status: status || 'available',
      image: imageFilename || '',
      description: description || ''
    });

    const saved = await car.save();
    res.status(201).json(saved);

    } catch (err) {
        next(err);
    }
}

//GET FUNCTION TO FETCH CAR

export const  getCars =async (req, res, next)=>{
    try {
           const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 12;
    const search = req.query.search || '';
    const category = req.query.category || '';
    const status = req.query.status || '';

    const query = {};
    if (search) {
      query.$or = [
        { make: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { color: { $regex: search, $options: 'i' } }
      ];
    }

    if(category) query.category= category;
    if(status) query.status =status;
     // ✅ FIXED: lowercase method name
    const totals = await Car.countDocuments(query);
    const cars = await Car.find(query).sort({createdAt:-1}).skip((page -1)*limit).limit(limit);

    const carWithAvaibility =cars.map( c => {
        const plain =c.toObject ?c.toObject(): c;
        plain.avaibility = c.getAvailabilitySummary();
        return plain;
    })
res.json({
    page,
    pages: Math.ceil(totals/ limit),
    totals,
    data : carWithAvaibility
})

    } catch (err) {
        next(err);
    }
}

//GET FUNCTION TO GET CAR BY ID  

// export const  getCarsById =async (req, res, next)=>{
//     try {
//      const car = await Car.findById(req.params.id);
//      if(!car) return res.status(404).json({
//         message: 'car not found '
//      })

//      const plain = car.toObject();
//      plain.avaibility = car.getAvailabilitySummary();
//      res.json(plain);


//     } catch (err) {
//         next(err);
//     }
// }

export const getCarsById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    const plain = car.toObject();
    plain.availability = car.getAvailabilitySummary();
    res.json(plain);
  } catch (err) {
    next(err);
  }
};


export const  updateCar =async (req, res, next)=>{
    try {
    const  car = await Car.findById(req.params.id);
    if(!car) return res.status(404).json({
        message:'car not found'
    });

    if(req.file){
        if(car.image){
            const oldPath =path.join(process.cwd(),
        'upload ',car.image);
        fs.unlink(err=>{
            if(err) console.warn('Failed  to delete old image :', err);
        });
        }
        car.image = req.file.filename;
    }
    else if(req.body.image !== undefined){
        if(!req.body.image){
const oldPath = path.join(process.cwd(),'uploads', car.image)
fs.unlink(oldPath,(err) => {
    if(err) console.warn('Failed to delete old image:',err);
});
        }

    }

      const fields = ['make','model','year','color','category','seats','transmission','fuelType','mileage','dailyRate','status','description'];
       fields.forEach(f => {
      if (req.body[f] !== undefined) {
        if (['year', 'seats', 'mileage', 'dailyRate'].includes(f))
          car[f] = Number(req.body[f]);
        else
          car[f] = req.body[f];
      }
    });

    const updated = await car.save();
    res.json(updated);

    } catch (err) {
        next(err);
    }
}

// delete method
export const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    // If car has an image, delete it from uploads folder
    if (car.image) {
      const filePath = path.join(process.cwd(), 'uploads', car.image);
      fs.unlink(filePath, (err) => {
        if (err) console.warn('Failed to delete image file:', err);
      });
    }

    res.json({ message: 'Car deleted successfully!' });
  } catch (err) {
    next(err);
  }
};

