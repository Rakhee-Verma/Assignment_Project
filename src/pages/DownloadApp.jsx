import "../App.css";
import googlePayImg from '../assets/images/googlePayImg.png';
import appStoreImg from '../assets/images/appStoreImg.png';
import group3Img from '../assets/images/group3.png';
import icon1Img from '../assets/images/iconImg1.png';
import icon2Img from '../assets/images/iconImg2.png';
import icon3Img from '../assets/images/iconImg3.png';
import icon4Img from '../assets/images/iconImg-4.png';
import MaskGroup from '../assets/images/MaskGroup.png';
import MaskGroup1 from '../assets/images/MaskGroup1.png';
import Group1Img from '../assets/images/Group1.png';
import Group2Img from '../assets/images/group2.png';
import AppointmentImg from '../assets/images/appointments.png';
const DownloadApp = () => {
  return (
    <div className=" containe-fluid pb-5 pt-3 download-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="text fw-bold">
              Get Started Today —<br />
              Download the App Now!
            </h2>
            <p className="mt-3 mb-4 text-muted title">
              Simplify consultations, manage patients, and <br />grow your practice—
              all in one place.
            </p>
            <div className="row g-3 mb-4">
              <div className="col-6">
                <div className="d-flex align-items-center icon-app border border-secondary ">
                  <img src={icon1Img} alt="icon1Img" width="35px" className="me-4" />
                  <small>Build Trust and Community with Forum</small>
                </div>
              </div>
              <div className="col-6">
                <div className="d-flex align-items-center icon-app border border-secondary">
                  <img src={icon2Img} alt="icon1Img" width="35px" className="me-4" />
                  <small>Earn More with Pay Per Conversation</small>
                </div>
              </div>
              <div className="col-6">
                <div className="d-flex align-items-center icon-app border border-secondary">
                  <img src={icon3Img} alt="icon1Img" width="35px" className="me-4" />
                  <small>Attract Patients with 5-Minute Free Call</small>
                </div>
              </div>
              <div className="col-6">
                <div className="d-flex align-items-center icon-app border border-secondary">
                  <img src={icon4Img} alt="icon1Img" width="35px" className="me-4" />
                  <small>Instant Access to Your Earnings with Wallet</small>
                </div>
              </div>
              <div className="d-flex gap-3">
                <img
                  src={googlePayImg}
                  alt="Google Play"
                  className="store-badge"
                />
                <img
                  src={appStoreImg}
                  alt="App Store"
                  className="store-badge"
                />
              </div>
            </div>

          </div>
          <div className=" col-md-6">
            <div className="row">
              <div className="col-2 position-relative">
                <img
                  src={MaskGroup}
                  alt="MaskGroup"
                  className="mask-group"
                />
                <img
                  src={MaskGroup1}
                  alt="MaskGroup1"
                  className="mask-img1"
                />
              </div>

              <div className="col-8 mb-5 position-relative">
                <img
                  src={AppointmentImg}
                  alt="AppointmentImg"
                  className="appointment-img img-fluid"
                />
              </div>

              <div className="col-2 position-relative">
                <img
                  src={Group1Img}
                  alt="Group1Img"
                  className="group1-img"
                />
                <img
                  src={Group2Img}
                  alt="Group2Img"
                  className="group2-img"
                />
                <img
                  src={group3Img}
                  alt="group3"
                  className="group3-img"
                />
              </div>


            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DownloadApp;
