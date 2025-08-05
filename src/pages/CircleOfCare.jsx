import "../App.css";
import iPhone15Img from '../assets/images/iPhone15.png';
import iPhoneImg from '../assets/images/iPhone.png';
import iPhone1Img from '../assets/images/iPhone15-1.png';
import amurtamDoctor from '../assets/images/amurtamDoctor.png';
const CircleOfCare = () => {
  return (
    <div className=" container-fluid py-5 circle-section">
      <div className="container">
        <h2 className="text-center fw-bold text mb-2">
          Join Our Circle of Care
        </h2>
        <p className="text-center mb-5 text-muted">
          Becoming a part of Amrutam is simple
        </p>
        <div className="row align-items-center  mb-5">
          <div className="col-md-6 pe-5">
            <div className="mb-3 p-3 border border-success text rounded">
              <strong>Step 1: Get your referral code</strong>
              <p className="mb-0 small">
                Contact us to receive your unique referral code.
              </p>
            </div>
            <div className="mb-3 p-3 rounded border border-success text">
              <strong>Step 2: Register on Amrutam</strong>
              <p className="mb-0 small">
                Sign up on the Amrutam Doctors app or website to join our specialist network.
              </p>
            </div>
            <div className="mb-3 p-3 rounded border border-success text">
              <strong>Step 3: Complete KYC</strong>
              <p className="mb-0 small">
                Fill in your details and upload the required documents for verification.
              </p>
            </div>
            <div className="mb-3 p-3 rounded border border-success text">
              <strong>Step 4: Start consulting</strong>
              <p className="mb-0 small">
                Once verified, begin offering consultations and helping patients.
              </p>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img
              src={amurtamDoctor}
              alt="Doctor signup"
              className="img-fluid rounded" width="80%"
            />
          </div>
        </div>
        <div className="text-center mb-4">
          <button className="btn  me-2" style={{backgroundColor:"#3A643C",color:'#fff'}}>Consultations</button>
          <button className=" btn border-success text me-2 ">Payment withdrawal</button>
          <button className="btn border-success text ">Schedule</button>
        </div>
       <div className="row text-center justify-content-center mb-5 my-5">
          <div className=" col-md-4 mt-4">
            <h6 className="mb-3  text fw-bold">Value Your Practice</h6>
            <img
              src={iPhone15Img}
              alt="iPhone15Img"
              className="img-fluid phone-img"
            />
          </div>
          <div className="col-md-4 mt-2">
            <img
              src={iPhoneImg}
              alt="iPhoneImg"
              className="img-fluid phone-img"
            />
            <h6 className="mb-3 text fw-bold mt-3">Today's Healing Journey</h6>
          </div>
          <div className="col-md-4 mt-4">
            <h6 className="mb-3 text fw-bold ">Consultation Details</h6>
            <img
              src={iPhone1Img}
              alt="iPhone1Img"
              className="img-fluid phone-img"
            />
          </div>
        </div>
        <div className="text-center">
          <button className="btn px-4 py-2" style={{backgroundColor:"#3A643C",color:'#fff'}}>Join Now</button>
        </div>
      </div>
    </div>
  );
};

export default CircleOfCare;
