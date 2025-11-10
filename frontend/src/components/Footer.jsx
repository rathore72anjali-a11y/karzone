import React from "react";
import { footerStyles as styles } from "../assets/dummyStyles";
import { Form, Link } from "react-router-dom";
import logo from "../assets/logocar.png";
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkedAlt, FaMarkdown, FaPhone, FaTwitter, FaYoutube } from "react-icons/fa";
import { GiCarKey } from "react-icons/gi";

const Footer = () => {
  return (
    <div>
      <footer className={styles.container}>
        <div className={styles.topElements}>
          <div className={styles.circle1} />
          <div className={styles.circle2} />
          <div className={styles.roadLine} />
        </div>

        <div className={styles.innerContainer}>
          <div className={styles.grid}>
            <div className={styles.brandSection}>
              <Link to="/" className="flex items-center">
                <div className={styles.logoContainer}>
                  <img
                    src={logo}
                    alt="logo"
                    className="h-[lem] w-auto block"
                    style={{
                      display: "block",
                      objectFit: "contain",
                    }}
                  />
                  <span className={styles.logoText}>KARZONE</span>
                </div>
              </Link>

              <p className={styles.description}>
                Premium car rental services with the latest models and exceptional customer service.
                Drive your dream car today!
              </p>

              <div className={styles.socialIcons}>
                {[FaFacebookF, 
                FaTwitter, 
                FaInstagram,
                 FaLinkedinIn,
                  FaYoutube,
                ].map((Icon, i) => (
                  <a href="#" key={i} className={styles.socialIcon}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
            {/* QUICK LINKS */}
           <div>
            <h3 className={styles.sectionTitle}>
             Quick Links 
             <span className={styles.underline}/>
            </h3>
            <ul className={styles.linkList}>
             {['Home', 'cars','Contact Us']. map((Link,i) => (
                <li key={i}>
                 <a
                  href=
                  {Link === 'Home'
                     ? '/' 
                     : Link === 'contact us' 
                     ? '/contact' : 'Cars' }
                  className={styles.linkItem}
                  >
                    <span className={styles.bullet}></span>
                    {Link}
                  </a>
               </li>
              ))}
            </ul>
           </div>
           {/* Contact */}
           <div>
            <h3 className={styles.sectionTitle}> Contact Us
            <span className={styles.underline}/>
            </h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <FaMapMarkedAlt className={styles.contactIcon}/>
                <span> 123 Drive Avenue , Auto City , CA 90201</span>
              </li>
               <li className={styles.contactItem}>
                <FaPhone className={styles.contactIcon}/>
                <span> +91 8989440122 </span>
              </li>
               <li className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon}/>
                <span>info@karzoneservices.com</span>
              </li>
            </ul>
          <div className={styles.hoursContainer}>
            <h4 className={styles.hoursTitle}> Buisness Time</h4>
            <div className={styles.hoursText}>
                <div className={styles.hoursText}>
                <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                <p>Saturday: 9:00 AM - 6:00 PM</p>
                <p>Sunday: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* NEWS LETTER */}
          <div>
            <h3 className={styles.sectionTitle}>newsLetter
            <span className={styles.underline}></span>
              </h3>
              <p className={styles.newsletterText}>
                Subscribe for special offers and updates
              </p>
              <form className=" space-y-3">
                <input type="email"
                 placeholder="Your Email Address"
                  className={styles.input}/>
                  <button type="Submit" className={styles.subscribeButton}>
                    <GiCarKey className="mr-2 text-lg sm:text-xl "/>
                    Subscribe Now
                  </button>
              </form>
           
          </div>
           </div>

           {/* BOTTOM COPYRIGHT */}

           <div className={styles.copyright}>
            <p>&copy; {new Date().getFullYear()} KARZONE.All Rights Reserved.</p>
            <p className="mt-3 md:mt-0">
              Designed By <a href="https://chatgpt.com/c/690ee794-8200-8322-8d94-ab3e36aa40dc"
               target="_blank" rel="nooper noreferrer" className={styles.designerLink}>
                Karzone Digital Services
              </a>

            </p>

           </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
