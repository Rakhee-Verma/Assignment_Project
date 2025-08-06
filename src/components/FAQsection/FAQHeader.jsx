import "./style.css";
import amrutamImg from '../../assets/images/amrutam.png';
import callIcon from '../../assets/images/callIcon.png';
import Icon1Img from '../../assets/images/icon1.png';
import Icon2Img from '../../assets/images/icon2.png';
import Icon3Img from '../../assets/images/icon3.png';
import Icon4Img from '../../assets/images/icon4.png';
import LessIconImg from '../../assets/images/LessIcon.png';
import headerImg from '../../assets/images/headerImg.png';
import searchIcon from '../../assets/images/searchIcon.png';
import { Link } from "react-router-dom";
export const FAQHeader = () => {
    return (
        <>
            <nav className="navbar navbar-expand-md px-4 shadow-sm ">
                <div className="container-fluid d-block flex-wrap text-center">
                    <div className="w-100  d-flex  align-items-center">
                        <p className=" d-flex align-items-center nav-icon contact-header">
                            <img src={callIcon} alt="" width="22px" className="pe-2" />
                            +91 9826352321
                        </p>
                        <img
                            src={amrutamImg}
                            alt="amrutam"
                            width="180px" height="auto" className="navbar-brand"
                        />
                    </div>


                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                        <ul className="navbar-nav  faq-nav">
                            <li className="nav-item">
                                <Link className="nav-link text" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text" href="#">Find Doctors</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text" href="#">Lab Tests</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text" href="#">Shop</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text" href="#">Forum</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text" href="#">About Us</a>
                            </li>
                        </ul>
                        <div className="d-flex align-item-center justify-content-between">
                            <div className="icon">
                                <img src={Icon1Img} alt="Icon1Img" width="15px" />
                            </div>
                            <div className="icon">
                                <img src={Icon2Img} alt="Icon1Img" width="15px" />
                            </div>
                            <div className="icon">
                                <img src={Icon3Img} alt="Icon1Img" width="15px" />
                            </div>
                            <div className="icon">
                                <img src={Icon4Img} alt="Icon1Img" width="15px" />
                            </div>
                            <div className="ps-4">
                                <img src={LessIconImg} alt="LessIconImg" width="10px" />
                            </div>

                        </div>
                    </div>
                </div>
            </nav>
            <div className="position-relative">
                <img
                    src={headerImg}
                    alt="FAQ banner"
                    className="w-100  object-fit-cover"
                    height="180px"
                />
                <div className="position-absolute top-0 start-50 translate-middle-x text-center w-100 pt-4" >
                    <h1 className=" mb-3">FAQ</h1>
                    <div className="input-group mx-auto mt-4" style={{ maxWidth: '450px', }}>
                        <span className="input-group-text bg-white rounded-pill-start">
                            <img src={searchIcon} alt="searchIcon" height="20" />
                        </span>
                        <input
                            type="text"
                            className="form-control rounded-pill-end ps-0"
                            placeholder="Search for any queries that you have"
                        />
                    </div>
                </div>
            </div>

        </>
    )
}