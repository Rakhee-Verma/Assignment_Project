import facebookIcon from '../../assets/images/facebook.png';
import instaIcon from '../../assets/images/instaIcon.png';
import youtubeIcon from '../../assets/images/youtubeIcon.png';
import twiterIcon from '../../assets/images/twiterIcon.png';
import linkdinIcon from '../../assets/images/linkdinIcon.png';
import pIcon from '../../assets/images/pIcon.png';
import './style.css';
const FAQFooter = () => {
  return (
    <footer className=" container-fluid text-dark py-5 footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            {/* <h4 className="fw-bold text mb-4">AMRUTAM</h4> */}
            <p className="mb-3 fw-bold title txtt ">Get in touch</p>
            <p className="small mb-1">support@amrutam.global</p>
            <p className="small mb-1">
              Amrutam Pharmaceuticals Pvt Ltd,<br />
              Chitragupt Ganj, Nai Sadak, Lashkar,<br />
              Gwalior - 474001
            </p>
            <p className="small pt-2">+91 9713171999</p>
             <div className="d-flex gap-3 mt-1">
              <a href="#">
                <img src={facebookIcon} alt="facebookIcon" className="social-icon" width='35px' />
              </a>
              <a href="#">
                <img src={instaIcon} alt="instaIcon" className="social-icon" width='35px' />
              </a>
              <a href="#">
                <img src={youtubeIcon} alt="youtubeIcon" className="social-icon" width='35px' />
              </a>
              <a href="#">
                <img src={twiterIcon} alt="twiterIcon" className="social-icon" width='35px' />
              </a>
              <a href="#">
                <img src={linkdinIcon} alt="linkdinIcon" className="social-icon" width='35px' />
              </a>
              <a href="#">
                <img src={pIcon} alt="pIcon" className="social-icon" width='35px' />
              </a>
            </div>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold txtt title">Information</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-dark text-decoration-none ">About Us</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">Terms and Conditions</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">Privacy Policy</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">Privacy Policy for Mobile App</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">Shipping and Return Policy</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">International Delivery</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">For Business, Hotels and Resorts</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold txtt title">Subscribe to our Newsletter and join <br/>Amrutam Family today!</h6>
          <form className="submit-form">
            {/* <div > */}
              <input type="email" placeholder='your email address' />
            <button type ="submit">Subscribe</button>
            {/* </div> */}
            
          </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FAQFooter;
