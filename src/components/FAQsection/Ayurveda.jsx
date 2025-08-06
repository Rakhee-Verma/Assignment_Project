
import appStoreImg from "../../assets/images/appStoreImg.png";
import googlePayImg from "../../assets/images/googlePayImg.png";
import phoneImg from "../../assets/images/phoneImg.png";
import speechImg from "../../assets/images/speechImg.png";
import frameImg from "../../assets/images/frame.png";
import EllipseImg from "../../assets/images/Ellipse.png";
import '../../assets/style/style.css'

export const Ayurveda = () => {
    return (
        <div className=" containe-fluid py-5 download-section">
            <div className="container">
                <div className="row  g-5 align-items-center">
                    <div className="col-md-5">
                        <h2 className="textt fw-bold">
                            Download Amrutam Ayurveda <br />App Now
                        </h2>
                        <p className="mt-3 mb-4 text-muted title me-5">
                            The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits
                        </p>
                        <div className="row g-3 mb-4 ">
                            <div className="col-6 ">
                                <div className="d-flex align-items-center icon-app border py-2 px-1">
                                    <div className="rounded-circle icon-img me-3 ms-2">
                                        <img src={speechImg} alt="icon1Img" width="30px" className=" p-1" />
                                    </div>
                                    <small>Access to <br />Prescriptions</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="d-flex align-items-center icon-app border py-2  px-1">
                                    <div className="rounded-circle icon-img me-3 ms-2 ">
                                        <img src={speechImg} alt="icon1Img" width="30px" className=" p-1" />
                                    </div>
                                    <small>Track health <br />efficiently</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="d-flex align-items-center icon-app border py-2 px-1">
                                    <div className="rounded-circle icon-img me-3 ms-2">
                                        <img src={speechImg} alt="icon1Img" width="30px" className=" p-1" />
                                    </div>
                                    <small>Direct Chat with<br /> Doctors</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="d-flex align-items-center icon-app border py-2 px-1">
                                    <div className="rounded-circle icon-img me-3 ms-2">
                                        <img src={speechImg} alt="icon1Img" width="30px" className=" p-1" />
                                    </div>
                                    <small>In-app reminders<br /> for consultations</small>
                                </div>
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
                                alt="appStoreImg"
                                className="store-badge"
                            />
                        </div>
                    </div>
                    <div className="col-md-7 ">
                        <div className="row">
                            <div className="ellipse-div mt-5">
                                <img src={EllipseImg} alt="callIcon" width='150px' />
                            </div>
                            <div className="phone-imgg mx-auto engagement-chart position-sticky ">
                                <img src={phoneImg}
                                    alt="App Screenshot"
                                    className="phone-mockup img-fluid " width="100%" />
                            </div>
                        </div>
                        <div className="row  frame-img mt-4">
                            <img
                                src={frameImg}
                                alt="Connecting box"
                                className="img-fluid rounded"
                                style={{ maxWidth: "40%" ,}}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};



