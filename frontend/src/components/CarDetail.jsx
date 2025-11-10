import React, { useEffect, useState } from "react";
import { carDetailStyles } from "../assets/dummyStyles";
import carsData from "../assets/carsData";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { 
  FaArrowLeft,
  FaCalendar,
  FaCalendarAlt,
  FaCheckCircle,
  FaCreditCard,
  FaEnvelope,
  FaGasPump,
  FaMapMarkedAlt,
  FaPhone,
  FaTachometerAlt,
  FaUser,
  FaUserFriends } from "react-icons/fa";

const CarDetail = () =>{
   const {id} = useParams();
    const location = useLocation();
    const Navigate = useNavigate();

    // today's date for date inputs
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
  }, []);

  // get car from router state or fallback to data
  const car =
    location.state?.car ||
    carsData.find((c) => String(c.id) === id);
  if (!car) return <div className="p-4 text-white">Car not found.</div>;

  // safe transmission label
  const transmissionLabel = car.transmission
    ? car.transmission.toLowerCase()
    : 'standard';

  // carousel
  const [currentImage, setCurrentImage] = useState(0);
  const carImages = [car.image, ...(car.images || [])];

  // booking form state
  const initialForm = {
    pickupDate: '',
    returnDate: '',
    pickupLocation: '',
    name: '',
    email: '',
    phone: '',
  };

   const [formData, setFormData] = useState(initialForm);
   const [activeField, setActiveField] = useState(null);

    // HANDLE INPUT CHANGE
const handleInputChange = (e) => {
    const {name, value} = e.target;
    setFormData((fd) => ({
        ...fd,
        [name] : value,

    }));
  };

    //Calculation function
  const calculateTotal = () =>
  {
    const{pickupDate,returnDate} = formData;
    if(pickupDate && returnDate) {
        const days = Math.max(
            1,
            Math.ceil(
                (new Date(returnDate) - new Date(pickupDate))
                /(1000 * 60 * 60 * 24)
            )
        );
        return days * car.price;
    }
    return car.price;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking Data:', formData);
    toast.success('Booking confirmed!', {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
    setFormData(initialForm);
  };

    const handleFocus = (field) => {
        setActiveField(field)
    };

    const handleBlur = () => {
        setActiveField(null);

    };

return (
  <div className={carDetailStyles.pageContainer}>
    {/*MAIN CONTENT*/}
    <div className={carDetailStyles.contentContainer}>
      <ToastContainer />
      <button
        onClick={() => Navigate(-1)}
        className={carDetailStyles.backButton}
      >
        <FaArrowLeft className={carDetailStyles.backButtonIcon} />
      </button>

      <div className={carDetailStyles.mainLayout}>
        <div className={carDetailStyles.leftColumn}>
          <div className={carDetailStyles.imageCarousel}>
              <img src={carImages[currentImage]} 
                            alt={car.name} 
                            className={carDetailStyles.carImage}/>
                             {carImages.length > 1 && (
                                <div className={carDetailStyles.carouselIndicator}>
                                    {carImages.map((_, idx) => (
                                        <button key={idx} 
                                        onClick={() => setCurrentImage(idx)}
                                        className={carDetailStyles.carouselIndicator(idx === currentImage)}
                                        >

                                        </button>
                                    ))}
                                </div>
                            )}

                             <h1 className={carDetailStyles.carName}>
                            {car.name}
                        </h1>
                        <p className={carDetailStyles.carPrice}>
                          ₹{car.price}
                          <span className={carDetailStyles.pricePerDay}>
                             /day
                          </span>
                        </p>

                                                <div className={carDetailStyles.specsGrid}>
                          {[
  { Icon: FaUserFriends, label: 'Seats', value: car.seats, color: 'text-orange-400' },
  { Icon: FaGasPump, label: 'Fuel', value: car.fuel, color: 'text-green-400' },
  { Icon: FaTachometerAlt, label: 'Mileage', value: car.mileage, color: 'text-yellow-400' },
  { Icon: FaCheckCircle, label: 'Transmission', value: transmissionLabel, color: 'text-purple-400' },
].map((spec, i) => {
  const Icon = spec.Icon; // ✅ define Icon variable first
  return (
    <div key={i} className={carDetailStyles.specCard}>
      <Icon className={`${spec.color} ${carDetailStyles.specIcon}`} />  {/* ✅ use as <Icon /> */}
      <p className={carDetailStyles.specLabel}>{spec.label}</p>         {/* ✅ fix label case */}
      <p className={carDetailStyles.specValue}>{spec.value}</p>
    </div>
  );
})}

          </div>

                        {/*ABOUT SECTION */}
                        <div className={carDetailStyles.aboutSection}>
                          <h2 className={carDetailStyles.aboutTitle}>
                            About this car
                          </h2>
                          <p className={carDetailStyles.aboutText}>
                            Experience luxury in the {car.name}
                             with its {transmissionLabel} Transmission and setting for 
                             {car.seats},every journey is exceptional
                          </p>
                          <p className={carDetailStyles.aboutText}>
                            {car.discription || 'this car combines performence and comfort for an unforgettable drive.'}
                          </p>
                        </div>
          </div>

          {/* RIGHT SIDE */}

          <div className={carDetailStyles.rightColumn}>
            <div className={carDetailStyles.bookingCard}>
              <h2 className={carDetailStyles.bookingTitle}>
                RESERVE 
                <span className="text-transparent bg-gradient-to.r from-orange-400 to-orange-500">
                  Your Drive
                </span>
              </h2>
              <p className={carDetailStyles.bookingsubtitle}>
                Fast &middot; secure &middot; Easy
              </p>
          <form onSubmit={handleSubmit} className={carDetailStyles.form}>
  <div className={carDetailStyles.grid2}>
    {/* Pickup Date */}
    <div className="flex flex-col">
      <label htmlFor="pickupDate" className={carDetailStyles.formLabel}>
        Pickup Date
      </label>
      <div
        className={`${carDetailStyles.inputContainer} ${
          activeField === "pickupDate" ? "border-orange-500" : ""
        }`}
      >
        <div className={carDetailStyles.inputIcon}>
          <FaCalendarAlt />
        </div>
        <input
          type="date"
          id="pickupDate"
          name="pickupDate"
          min={today}
          onChange={handleInputChange}
          onFocus={() => handleFocus("pickupDate")}
          onBlur={handleBlur}
          required
          className={carDetailStyles.inputField}
        />
      </div>
    </div>

    {/* Return Date */}
    <div className="flex flex-col">
      <label htmlFor="returnDate" className={carDetailStyles.formLabel}>
        Return Date
      </label>
      <div
        className={`${carDetailStyles.inputContainer} ${
          activeField === "returnDate" ? "border-orange-500" : ""
        }`}
      >
        <div className={carDetailStyles.inputIcon}>
          <FaCalendarAlt />
        </div>
        <input
          type="date"
          id="returnDate"
          name="returnDate"
          min={formData.pickupDate || today}
          onChange={handleInputChange}
          onFocus={() => handleFocus("returnDate")}
          onBlur={handleBlur}
          required
          className={carDetailStyles.inputField}
        />
      </div>
    </div>
  </div>

  {/* Pickup Location */}
  <div className="flex flex-col">
    <label htmlFor="pickupLocation" className={carDetailStyles.formLabel}>
      Pickup Location
    </label>
    <div
      className={`${carDetailStyles.inputContainer} ${
        activeField === "pickupLocation" ? "border-orange-500" : ""
      }`}
    >
      <div className={carDetailStyles.inputIcon}>
        <FaMapMarkedAlt />
      </div>
      <input
        type="text"
        id="pickupLocation"
        name="pickupLocation"
        placeholder="Enter pickup location"
        value={formData.pickupLocation}
        onChange={handleInputChange}
        onFocus={() => handleFocus("pickupLocation")}
        onBlur={handleBlur}
        required
        className={carDetailStyles.textInputField}
      />
    </div>
  </div>

  {/* Full Name */}
  <div className="flex flex-col">
    <label htmlFor="name" className={carDetailStyles.formLabel}>
      Full Name
    </label>
    <div
      className={`${carDetailStyles.inputContainer} ${
        activeField === "name" ? "border-orange-500" : ""
      }`}
    >
      <div className={carDetailStyles.inputIcon}>
        <FaUser />
      </div>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Your Full Name"
        value={formData.name}
        onChange={handleInputChange}
        onFocus={() => handleFocus("name")}
        onBlur={handleBlur}
        required
        className={carDetailStyles.textInputField}
      />
    </div>
  </div>

  {/* Email */}
  <div className="flex flex-col">
    <label htmlFor="email" className={carDetailStyles.formLabel}>
      Email Address
    </label>
    <div
      className={`${carDetailStyles.inputContainer} ${
        activeField === "email" ? "border-orange-500" : ""
      }`}
    >
      <div className={carDetailStyles.inputIcon}>
        <FaEnvelope />
      </div>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleInputChange}
        onFocus={() => handleFocus("email")}
        onBlur={handleBlur}
        required
        className={carDetailStyles.textInputField}
      />
    </div>
  </div>

  {/* Phone */}
  <div className="flex flex-col">
    <label htmlFor="phone" className={carDetailStyles.formLabel}>
      Phone Number
    </label>
    <div
      className={`${carDetailStyles.inputContainer} ${
        activeField === "phone" ? "border-orange-500" : ""
      }`}
    >
      <div className={carDetailStyles.inputIcon}>
        <FaPhone />
      </div>
      <input
        type="tel"
        id="phone"
        name="phone"
        placeholder="Your Phone Number"
        value={formData.phone}
        onChange={handleInputChange}
        onFocus={() => handleFocus("phone")}
        onBlur={handleBlur}
        required
        className={carDetailStyles.textInputField}
      />
    </div>
  </div>

  {/* Submit */}
  <button type="submit" className={carDetailStyles.submitButton}>
    <FaCreditCard className="mr-2 group-hover:scale-110 transition-transform" />
    <span>Confirm Booking</span>
  </button>
</form>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
  

}
export default CarDetail;