import React from "react";
import { carPageStyles, carPageStyles as styles } from "../assets/dummyStyles";
import carsData from "../assets/carsData";
import { Car } from "lucide-react";
import { FaArrowRight, FaGasPump, FaShieldAlt, FaTachometerAlt, FaUserFriends } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const Cars = () => {

    const navigate = useNavigate();
    return(

        <div className={carPageStyles.pageContainer}>

            {/* MAIN CONTENT */}
            <div className={carPageStyles.contentContainer}>
                <div className={carPageStyles.headerContainer}>
                    <div className={carPageStyles.headerDecoration}/>
                    <h1 className={carPageStyles.title}>
                        Premium Cars Collections
                    </h1>
                    <p className= {carPageStyles.subtitle}>
                        Discover our exclusive fleet of luxuy vehicals. Each car is 
                        meticulously maintained and ready for your journey
                    </p>

                </div>
                <div className={carPageStyles.gridContainer}>
                    {carsData.map((car) => (
  <div key={car.id} className={carPageStyles.carCard}>
    {/* IMAGE SECTION */}
    <div className="relative">
      <img
        src={car.image}
        alt={car.name}
        className={carPageStyles.carImage}
      />
      <div className={`${carPageStyles.priceBadge} absolute bottom-2 right-2`}>
        {car.price}/day
      </div>
    </div>

    {/* DETAILS SECTION */}
    <div className={carPageStyles.cardContent}>
      <div className={carPageStyles.headerRow}>
        <h3 className={carPageStyles.carName}>{car.name}</h3>
        <p className={carPageStyles.carType}>{car.type}</p>
      </div>

      {/* SPECS */}
      <div className={carPageStyles.specsGrid}>
        <div className={carPageStyles.specItem}>
          <FaUserFriends className="text-sky-400" />
          <span>{car.seats} seats</span>
        </div>
        <div className={carPageStyles.specItem}>
          <FaGasPump className="text-amber-400" />
          <span>{car.fuel}</span>
        </div>
        <div className={carPageStyles.specItem}>
          <FaTachometerAlt className="text-emerald-400" />
          <span>{car.mileage}</span>
        </div>
        <div className={carPageStyles.specItem}>
          <FaShieldAlt className="text-purple-400" />
          <span>Premium</span>
        </div>
      </div>

      {/* BOOK BUTTON */}
      <button
        onClick={() => navigate(`/cars/${car.id}`, { state: { car } })}
        className={`${carPageStyles.bookButton} mt-4 relative z-20`}
      >
        <span className={carPageStyles.buttonText}>Book Now</span>
        <FaArrowRight className={carPageStyles.buttonIcon} />
      </button>
    </div>
  </div>
))}
                </div>
                <div className={carPageStyles.decor1}></div>
                <div className={carPageStyles.decor2}></div>
                
        
            </div>

        </div>
    )
}
export default Cars;