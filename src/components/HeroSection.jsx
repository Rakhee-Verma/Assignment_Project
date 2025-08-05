import './style.css';
import doctorGroup from '../assets/images/doctor-group.png'; 

export const HeroSection = () => {
    return (
        <div className=" hero-section container-fluid  py-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-7 mt-5">
                        <p className="text-muted">Namaste, Welcome to Amrutam</p>
                        <h2 className="fw-bold fs-1">
                            Join Amrutam – <span className="text">Grow Your Practice</span>
                        </h2>
                        <p className="text-secondary fs-5">
                            Connect with more patients, set your own schedule, 
                            <span className='d-block'>  and grow your Ayurvedic practice effortlessly.</span>
                          
                        </p>
                        <button className="bttn px-4 py-2 mt-4">Join Now</button>
                        <div className="d-flex hero-text mt-4 gap-4 my-3">
                            <div className='text-center border-end pe-4'>
                                <h3 className="fs-5 mb-0">500+</h3>
                                <p className="text-muted ">Average Active<span className='d-block'>Users</span> </p>
                            </div>
                            <div  className='text-center'>
                                <h3 className="fw-600 fs-5 mb-0">40+</h3>
                                <p className="text-muted ">Average daily <span className='d-block'>free calls</span></p>
                            </div>
                        </div>


                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="col-md-5 text-center mt-4 mt-md-0">
                        <div className="position-relative">
                            <img src={doctorGroup} alt="Doctors" className="img-fluid" style={{ maxHeight: '350px' }} />
                            {/* Add floating icons if needed */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

