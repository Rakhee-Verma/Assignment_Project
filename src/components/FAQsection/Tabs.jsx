import { useState } from "react";
// import iconImg from "../assets/images/
import iconImg  from '../../assets/images/LessIcon.png'
import icon5Img from "../../assets/images/icon5.png";
import chevronImg from "../../assets/images/chevron.png";
import '../../assets/style/style.css'
export const MainTab = () => {
  const tabsData = [
    { label: "Consultation" },
    { label: "Wallet" },
    { label: "Forum" },
    { label: "Shop" },
  ];

  const faqs = [
    {
      question: "What types of consultations are available?",
      answer: "We provide three types of consultations – video, instant call and chat consultation.",
    },
    { question: "Can I get refund for the wallet money?", answer: "Wallet money is non-refundable. However, it can be used for various services and consultations available on the platform." },
    { question: "What is the Amrutam Forum?", answer: "Amrutam Forum is a community platform where users can ask questions, share experiences, and connect with Ayurvedic experts." },
    { question: "Can I pause the audio consultation?", answer: "No, audio consultations cannot be paused once they have started." },
    {
      question: "Is there a minimum duration for an audio consultation?",
      answer: "Yes, the minimum duration for an audio consultation is typically 15 minutes.",
    },
    { question: "Can I get refund for the wallet money?", answer: "Wallet money is non-refundable. However, it can be used for various services and consultations available on the platform." },
    { question: "What is the Amrutam Forum?", answer: "Amrutam Forum is a community platform where users can ask questions, share experiences, and connect with Ayurvedic experts." },
    { question: "Can I pause the audio consultation?", answer: "No, audio consultations cannot be paused once they have started." },
    {
      question: "Is there a minimum duration for an audio consultation?",
      answer: "Yes, the minimum duration for an audio consultation is typically 15 minutes.",
    },
  ];

  const [activeTab, setActiveTab] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="container-fluid tab-container">
        <div className="container py-5 ">
          <div className=" d-flex justify-content-center gap-5 pe-5 pb-2 mb-4">
            {tabsData.map((tab, index) => (
              <div 
                key={index}
                onClick={() => setActiveTab(index)}
                style={{
                  cursor: "pointer",
                  fontWeight: activeTab === index ? "bold" : "normal",
                  color: activeTab === index ? "#265D3B" : "#000",
                  borderBottom: activeTab === index ? "2px solid #265D3B" : "none",
                  paddingBottom: "4px",
                }}
              >
                {tab.label}
              </div>
            ))}
          </div>
          <div className="row faq-list">
              {faqs.map((faq, index) => (
              <div className="border-bottom py-3" key={index}>
                <div className="d-flex  justify-content-between align-items-center px-1 text-muted"
                  style={{ cursor: "pointer" }} >
                  <span className="fw-medium">{faq.question}</span>
                  <div onClick={() => toggleFAQ(index)}>
                    {openIndex!==index?
                    <img
                    src={iconImg}
                    alt="toggle"
                    width="10"
                    />: <img
                    src={icon5Img}
                    alt="toggle"
                    width="10"
                    />}
                  </div>
                  
                </div>
                {openIndex === index && (
                  <div className="text-muted pt-3 px-1 ans-text">
                    {faq.answer || " "}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-5 pt-5">
            <button
              className="btn px-4 py-2 shadow"
              style={{ backgroundColor: "#FFF7E2", color: "#3A643C", borderRadius: "6px" }}
            >
              Load More <img src={chevronImg}  alt="chevronImg" width="15px"
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
