import React, { useEffect, useState } from "react";
import { loginStyles, loginStyles as styles } from "../assets/dummyStyles";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";
import logo from "../assets/logocar.png";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";


const Login = () => {
const navigate = useNavigate();
const location = useLocation();

const[ credentials , setcardentials] = useState({email : '' , password : '' });
const[ showPassword , setShowPassword] = useState(false);
const[ isActive , setIsActive] = useState(false);

useEffect(() => {
    setIsActive(true);

},[]);

const handlechange = e => {
    setcardentials((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,


    }));
};
const handlesubmit = e => {
    e.preventDefault();
    console.log("login details", credentials);
    localStorage.setItem("authToken" ,"your-authentication-token-here");
    
    toast.success('Login Successful! Welcome back', {
      position: 'top-right',
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
      onClose: () => {
        const redirectPath ='/';
        navigate(redirectPath, { replace: true });
      }
    });

}
      const togglepasswordvisibilty = () => setShowPassword(prev => !prev);

    return (
      <div className={loginStyles.pageContainer}>
        {/* Animated Dark Background */}
        <div className={loginStyles.animatedBackground.base}>
          <div
            className={`${loginStyles.animatedBackground.orb3} ${
              isActive ? "-translate-x-10 translate-y-20" : ""
            }`}
          />
        </div>

        <a href="/" className={loginStyles.backButton}>
          <FaArrowLeft className="text-sm sm:text-base" />
          <span className="font-medium text-xs sm:text-sm">Back To Home</span>

        </a>
        {/* LOGIN CARD */}
        <div
          className={`${loginStyles.loginCard.container} ${
            isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
          } }`}>

             <div
          className={`${loginStyles.loginCard.container} ${
            isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
          } }`}/>

           <div
          className={`${loginStyles.loginCard.container} ${
            isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
          } }`}/>

          <div className={loginStyles.loginCard.card}>
            <div className={loginStyles.loginCard.decor1}>
                <div className={loginStyles.loginCard.logoText}>
                    <img
                    src={logo}
                    alt="logo"
                    className="h-[1em] w-auto block"
                    style={{
                        display: "block",
                        objectFit: "contain",
                    }}
                    />
                    <span className="font-bold tracking-wider">KARZONE</span>
                </div>
            </div>
            <h1 className={loginStyles.loginCard.title}>
                Premium Drive
            </h1>
            <p className={loginStyles.loginCard.subtitle}>
                Luxury Mobility Experience
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handlesubmit}className={loginStyles.form.container}>
            <div className={loginStyles.form.inputContainer}>
                <div className={loginStyles.form.inputWrapper}>
                    <div className={loginStyles.form.inputIcon}>
                        <FaUser/>
                    </div>
                    <input type="email"
                     name="email"
                     value={credentials.email} 
                     onChange={handlechange}
                     placeholder="Enter your email"
                     required
                     className={loginStyles.form.input}
                     />
                </div>
            </div>

             <div className={loginStyles.form.inputContainer}>
                <div className={loginStyles.form.inputWrapper}>
                    <div className={loginStyles.form.inputIcon}>
                        <FaLock/>
                    </div>
                    <input type={showPassword ?"text" : "password"}
                     name="password"
                     value={credentials.password} 
                     onChange={handlechange}
                     placeholder="Enter your password"
                     required
                     className={loginStyles.form.input}
                     />
                     <div onClick={togglepasswordvisibilty} 
                     className={loginStyles.form.passwordToggle}>
                        {showPassword ? <FaEyeSlash/> : <FaEye/>}
                     </div>
                </div>
            </div>

            <button type="submit" className={loginStyles.form.submitButton}>
                <span className={loginStyles.form.buttonText}>
                    ACCESS PRIMIUM GARAGE
                </span>
                <div className={loginStyles.form.buttonHover}/>
            </button>
          </form>
          <div className={loginStyles.signupSection}>
            <p className={loginStyles.signupText}>
                Don't Have An Account ?
            </p>
            <a href="Signup" className={loginStyles.signupButton}>
                CREATE ACCOUNT
            </a>
          </div>
        </div>
             <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastStyle={{
          backgroundColor: '#fb923c',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(249, 115, 22, 0.25)'
        }}
      />
      </div>
      
    );
}

export default Login;    