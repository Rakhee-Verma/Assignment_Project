import "../App.css";
import contactedImg from '../assets/images/contactImg.jpg';

const ContactForm = () => {
  return (
    <div className="container-fluid  py-5 circle-section">
      <div className="container">
        <h2 className="text-center text fw-bold mb-3">Let’s Connect</h2>
        <p className="text-center text-muted title mb-5">
          We're here to help you on your wellness journey. Reach out to us for any questions,<br/>
          product inquiries, or personalized advice.
        </p>

        <div className="row align-items-center gy-4">
          <div className="col-md-6">
            <img
              src={contactedImg}
              alt="Connect"
              className="img-fluid rounded shadow-sm"
            />
          </div>
          <div className="col-md-6 form-input">
            <div className="p-4 border rounded ">
              <form>
                <div className="row mb-3">
                  <div className="col">
                    <label className="form-label text" style={{fontSize:'0.8rem'}}>Your Name</label>
                    <input type="text" className="d-block" placeholder="Vikas Kumar" />
                  </div>
                  <div className="col">
                    <label className="form-label text" style={{fontSize:'0.8rem'}}>Your Contact Number</label>
                    <input type="text" className="form-control" placeholder="8743414476" />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label text" style={{fontSize:'0.8rem'}}>Your Email</label>
                  <input type="email" className="form-control" placeholder="vikass@gmail.com" />
                </div>

                <div className="mb-4">
                  <label className="form-label text" style={{fontSize:'0.8rem'}}>Message (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="I want to On-board as a Doctor"
                  />
                </div>
                 <button className="btn px-4 py-2" style={{backgroundColor:"#3A643C",color:'#fff'}}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
