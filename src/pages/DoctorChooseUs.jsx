import "../App.css";
import frame1Img from '../assets/images/frame1.png';
import frame2Img from '../assets/images/frame2.png';
import callIcon from '../assets/images/callIcon.png';
import frame4Img from '../assets/images/frame4.png';
import frame3Img from '../assets/images/frame3.png';
import homeFrame from '../assets/images/homeFrame.png';
import frame5Img from '../assets/images/Frame5.png';
import frame10Img from '../assets/images/frame10.png';
import chatFrameImg from '../assets/images/chatFrame.png';
import frame7Img from '../assets/images/frame7.png';
import frame9Img from '../assets/images/frame9.png';
import frame6Img from '../assets/images/Frame6.png';
import frame8Img from '../assets/images/frame8.png';
import frame11Img from '../assets/images/frame11.png';
import frame12Img from '../assets/images/frame12.png';
import Vector1Img from '../assets/images/Vector1.png';
import VectorImg from '../assets/images/Vector.png';
import Vector2Img from '../assets/images/Vector2.png';

export const DoctorsChooseUs = () => {
    return (
        <>
            <div className="container-fluid circle-section ">
                <div className="container py-5">
                    <h2 className="text-center fw-bold text mb-2">
                        Why Doctors Choose Us?
                    </h2>
                    <p className="text-center text-muted mb-5" >
                        Unlock the Benefits of Smarter Healthcare Management and Patient Care
                    </p>
                    <div className="row  g-5 align-items-center gy-4 mb-5">
                        <div className="col-md-6 text-center pe-5 pt-4">
                            <div className="position-relative d-inline-block">
                                <img src={VectorImg} alt="background" className="img-fluid"
                                    width="180px" />
                                <img
                                    src={callIcon}
                                    alt="callIcon"
                                    className="position-absolute img-fluid"
                                    style={{
                                        top: '0',
                                        left: '10%',
                                        width: '50px'
                                    }}
                                />
                                <img
                                    src={frame1Img}
                                    alt="Doctor card"
                                    className="position-absolute img-fluid rounded"
                                    style={{
                                        top: '30%',
                                        left: '50%',
                                        width: '100%',
                                        height: '70px'
                                    }}
                                />
                                <img
                                    src={frame2Img}
                                    alt="Connecting box"
                                    className="position-absolute img-fluid rounded"
                                    style={{
                                        top: '75%',
                                        left: '-15%',
                                        width: '70%'
                                    }}
                                />

                            </div>
                        </div>
                        <div className="col-md-6 mb-5 px-5">
                            <h5 className=" text mb-2">Instant <span className="fw-bold ">FREE</span> 5–Mins Call</h5>
                            <p className="text-muted me-5 " style={{ letterSpacing: '1px' }}>
                                We understand the importance of building trust with your patients. That’s why Amrutam offers a <strong>free 5–minute call</strong>, helping you connect instantly and foster lasting patient relationships with ease.
                            </p>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 my-5 pt-0 ">
                            <h5 className="fw-bold mb-2 text mt-5">Forum for Meaningful Connections</h5>
                            <p className="text-muted title pe-5 me-5">
                                We value your journey in Ayurveda. The Amrutam Forum helps you engage with patients, answer questions, while the “Thoughts” section allows you to share deeper Ayurvedic wisdom.
                            </p>
                        </div>
                        <div className="col-md-6 forum-imgs ">
                            <div className="position-relative d-inline-block">
                                <img src={Vector1Img} alt="background" className="img-fluid"
                                    width="180px" />
                                <img
                                    src={frame4Img}
                                    alt="callIcon"
                                    className="position-absolute img-fluid"
                                    style={{
                                        top: '0',
                                        left: '10%',
                                        width: '50px'
                                    }}
                                />
                                <img
                                    src={frame3Img}
                                    alt="Doctor card"
                                    className="position-absolute img-fluid rounded frame3-img"
                                    style={{
                                        top: '1.5rem',
                                        left: '7rem',
                                        width: '100%',
                                        height: '130px'
                                    }}
                                />
                                <img
                                    src={homeFrame}
                                    alt="Connecting box"
                                    className="position-absolute img-fluid rounded"
                                    style={{
                                        top: '35%',
                                        left: '-25%',
                                        width: '60%',
                                        height: "180px"
                                    }}
                                />

                            </div>
                        </div>
                    </div>
                    <div className="row align-items-center my-5 gy-4">
                        <div className="col-md-6 ps-5">
                            <div className="d-flex position-relative">
                                <img
                                    src={Vector2Img}
                                    alt="background"
                                    className="img-fluid ms-5"
                                    width="180px"
                                />
                                <img
                                    src={frame5Img}
                                    alt="Select session mode"
                                    className="img-fluid rounded position-absolute"
                                    style={{
                                        top: '1.9rem',
                                        left: '-10%',
                                        width: '40%',
                                        height: "80px"
                                    }}
                                />
                                <img
                                    src={frame10Img}
                                    alt="icon"
                                    className="position-absolute iconImg img-fluid p-2"
                                    style={{
                                        top: '1.9rem',
                                        left: '34%'
                                    }}
                                />
                                <img
                                    src={chatFrameImg}
                                    alt="Patient Info"
                                    className="img-fluid rounded position-absolute"
                                    style={{
                                        top: '8rem',
                                        left: '26%',
                                        width: '150px',
                                        height: "100px"
                                    }}
                                />
                            </div>
                        </div>

                        <div className="col-md-6 mb-5" >
                            <h5 className="fw-bold text title mb-2 ps-5 ">Choose Your Session Mode</h5>
                            <p className="text-muted title ps-5 me-4">
                                Amrutam offers you to connect with patients via Instant Chat, Instant Call, or Schedule Video call. Each option offers flexibility and personalized care to suit individual needs.
                            </p>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mt-4">
                            <h5 className="fw-bold text title mb-2">Smart Wallet</h5>
                            <p className="text-muted title pe-5">
                                We understand the need for seamless transactions. With Amrutam Wallet, you can easily withdraw payments, and for your security, a one-time password is sent to your registered mobile number during withdrawals.
                            </p>
                        </div>
                        <div className="col-md-6 text-center">
                            <div className="d-inline-block position-relative  ">
                                <img src={Vector1Img} alt="background" className="img-fluid"
                                    width="180px" />
                                <img src={frame9Img}
                                    alt="icon"
                                    className="img-fluid call-icon px-2 position-absolute"
                                    style={{
                                        top: '2%',
                                        right: '63%',
                                    }} />
                                <img
                                    src={frame7Img}
                                    alt="Wallet Summary"
                                    className="img-fluid rounded  position-absolute"
                                    width='250px'
                                    style={{
                                        right: "-52%",
                                    }}
                                />
                                <img
                                    src={frame6Img}
                                    alt="Recent Withdrawal"
                                    className="img-fluid rounded mt-4 ms-3  position-absolute"
                                    width='220px'
                                    style={{
                                        top: '38%',
                                        right: "50%",
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-6">
                            <div className="d-inline-block position-relative">
                                <img
                                    src={Vector2Img}
                                    alt="background"
                                    className="img-fluid ms-5"
                                    width="180px"
                                />
                                <img
                                    src={frame8Img}
                                    alt="Toggle Option"
                                    className="img-fluid rounded position-absolute mt-5"
                                    width="150px"
                                    style={{
                                        top: '-12%',
                                        left: '-4%',
                                    }}
                                />
                                <img
                                    src={frame11Img}
                                    alt="icon"
                                    className="img-fluid iconImg position-absolute p-2"
                                    style={{
                                        top: '-8%',     
                                        left: '62%'     
                                    }}
                                />
                                <img
                                    src={frame12Img}
                                    alt="Doctor Card"
                                    className="img-fluid rounded me-5 pe-4 position-absolute"
                                    width="300px"
                                    style={{
                                        right: '-75%',
                                        top: '75%'    
                                    }}
                                />
                            </div>

                        </div>
                        <div className="col-md-6 mt-5">
                            <h5 className="fw-bold text title mb-2 mt-4">Flexible Work Timing</h5>
                            <p className="text-muted title pe-5 me-5">
                                We recognize the importance of managing your time. With the availability toggle in the doctor's app, you control when patients can book consultations, ensuring a balanced and stress-free practice.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};


