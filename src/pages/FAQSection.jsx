import React, { useState } from 'react';
import '../App.css';
import iconImg from '../assets/images/icon.png';
export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const faqs = [
        {
            question: 'What is Amrutam?',
            answer: 'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
        },
        {
            question: 'How does Amrutam help me grow as a practitioner?',
            answer:'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
        },
        {
            question: 'How do I become a part of Amrutam Doctor?',
            answer:'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
                
        },
        {
            question: 'What is Amrutam Global as a platform?',
            answer:'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
        },
        {
            question: 'What documents do I need to provide?',
            answer:'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
        },
        {
            question: 'Is there a fee to join Amrutam?',
            answer:'Amrutam is a trusted platform connecting Ayurvedic experts with people seeking holistic healthcare solutions.Join our growing community and doctors to share your expertise,grow your practice,and make a lasting impact.',
        },
    ];
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <>
            <div className="container-fluid pb-5 circle-section">
                <div className="container mb-5">
                    <h1 className="fw-bold text text-center">
                        Frequently Asked Questions
                    </h1>
                    <p className='text-muted text-center mb-5'>Find quick answers to common questions to help you navigate the app and its features easily.</p>
                    <div className="row feq-list ">
                        {faqs.map((item, index) => (
                            <div className='border-bottom py-3' key={index}>
                                <div className=" d-flex justify-content-between px-1 text-muted" >
                                    {item.question}
                                    <span>
                                        <img src={iconImg} alt='iconImg' width="8px"
                                            onClick={() => toggleFAQ(index)} />
                                    </span>
                                </div>
                                {openIndex === index && <div className='text-muted ans-text pt-3' >{item.answer}</div>}
                            </div>
                        ))}
                    </div>
                    <div className="text-center py-4">
          <button className="btn px-4 py-2" style={{backgroundColor:"#3A643C",color:'#fff'}}>See More</button>
        </div>
                </div>
            </div>
        </>
    );
};



