import facebookIcon from '../../assets/images/facebook.png';
import instaIcon from '../../assets/images/instaIcon.png';
import youtubeIcon from '../../assets/images/youtubeIcon.png';
import twiterIcon from '../../assets/images/twiterIcon.png';
import linkdinIcon from '../../assets/images/linkdinIcon.png';
import pIcon from '../../assets/images/pIcon.png';
import './footer.css';
const Footer = () => {
  return (
    <footer className=" container-fluid text-dark py-5 footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h4 className="fw-bold text mb-4">AMRUTAM</h4>
            <p className="mb-3 fw-bold title text ">Get in touch</p>
            <p className="small mb-1">support@amrutam.global</p>
            <p className="small mb-1">
              Amrutam Pharmaceuticals Pvt Ltd,<br />
              Chitragupt Ganj, Nai Sadak, Lashkar,<br />
              Gwalior - 474001
            </p>
            <p className="small pt-2">+91 9713171999</p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold text title">Information</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-dark text-decoration-none lh-lg">About Us</a></li>
              <li><a href="#" className="text-dark text-decoration-none lh-lg">Terms and Conditions</a></li>
              <li><a href="#" className="text-dark text-decoration-none lh-lg">Privacy Policy</a></li>
              <li><a href="#" className="text-dark text-decoration-none lh-lg">Privacy Policy for Mobile App</a></li>
              <li><a href="#" className="text-dark text-decoration-none lh-lg">Shipping and Return Policy</a></li>
              <li><a href="#" className="text-dark text-decoration-none lh-lg">International Delivery</a></li>
              <li><a href="#" className="text-dark text-decoration-none ">For Business, Hotels and Resorts</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold text title">Follow Us</h6>
            <div className="d-flex gap-3 mt-4">
              <a href="#">
                <img src={facebookIcon} alt="facebookIcon" className="social-icon" width='30px' />
              </a>
              <a href="#">
                <img src={instaIcon} alt="instaIcon" className="social-icon" width='30px' />
              </a>
              <a href="#">
                <img src={youtubeIcon} alt="youtubeIcon" className="social-icon" width='30px' />
              </a>
              <a href="#">
                <img src={twiterIcon} alt="twiterIcon" className="social-icon" width='30px' />
              </a>
              <a href="#">
                <img src={linkdinIcon} alt="linkdinIcon" className="social-icon" width='30px' />
              </a>
              <a href="#">
                <img src={pIcon} alt="pIcon" className="social-icon" width='30px' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
