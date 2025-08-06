import "./header.css";
import amrutamImg from '../../assets/images/amrutam.png';
import { FaUserPlus } from 'react-icons/fa';
import { Link } from "react-router-dom";

export const Header = () => {
    return (
        <>
             <div className="container-fluid header px-4 py-1">
                <div className="row header-text">
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                         <p className='pt-3 txt' >Register Yourself As An Amrutam Doctor</p>
                    </div>
                    <div className="col-md-4 header-join text-center pt-2  me-5">
                        <p> <FaUserPlus className="me-1 mb-1" />Join Now</p>
                    </div>
                </div>
            </div>
           
            <nav className="navbar navbar-expand-md px-4 shadow-sm">
                <div className="container-fluid d-block flex-wrap text-center">
                    <div>
                        <img src={amrutamImg} alt="amrutam" width="267px" height="35px" className="navbar-brand"/>
                    </div>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-center " id="navbarNav">
                        <ul className="navbar-nav main-navbar title">
                            <li className="nav-item">
                                <a className="nav-link" href="#">About Us</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Onboarding</a>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-muted" to="/faq">FAQ</Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Testimonials</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}