import "../App.css";
import doctorIMg from '../assets/images/doctorImg.jpg';
import starImg from '../assets/images/starImg.png';
const Testimonials = () => {
  return (
    <section className=" container-fluid circle-section py-5 ">
      <div className="container">
        <h2 className="text-center text fw-bold">
          What other Ayurvedic Doctors are Saying
        </h2>
        <p className="text-center text-muted mb-5">
          Trusted by experts – Hear what Ayurvedic doctors say about Amrutam!
        </p>
        <div className="row d-flex justify-content-center g-4">
          <div className="col-md-4 cart-font">
            <div className="card border-0 p-3 ">
              <div className="mb-3">
                <div className=" row d-flex">
                  <div className="col-2 ">
                    <img
                      src={doctorIMg}
                      alt="doctorIMg"
                      className="rounded-circle "
                      width="40"
                      height="40"
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center"
                      }}
                    />
                  </div>
                  <div className="col-10">
                    <div className="d-flex" >
                      <h6 className=" text-size ms-2">Dr. Pooja Deshmukh,</h6>
                      <small className="text-muted dr-title">BAMS</small>
                    </div>
                    <img src={starImg} alt="starImg" className="ms-2" />
                  </div>
                </div>

              </div>
              <p className="small text-dark ">Amrutam's formulations stay true to the ancient wisdom of Ayurveda. Their authentic, chemical-free products have helped relieve common issues like weight gain. I often recommend them to my patients seeking natural healing.</p>
            </div>
          </div>
          <div className="col-md-4 card-color">
            <div className="card border-0 p-3">
              <div className=" mb-3">
                <div className="row d-flex">
                  <div className="col-2">
                    <img
                      src={doctorIMg}
                      alt="doctorIMg"
                      className="rounded-circle me-3"
                      width="50"
                      height="50"
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center"
                      }}
                    />
                  </div>
                  <div className="col-10">
                    <div className="d-flex " >
                      <h6 className="mb-0 fw-bold ms-2">Dr. Rajesh Iyer, </h6>
                      <small className="text-muted ps-1">Ayurvedic Practitioner</small>
                    </div>
                    <img src={starImg} alt="starImg" className="ms-2"  />
                  </div>
                </div>
              </div>
              <p className="small text-dark ayurvedic-font">"Amrutam beautifully bridges the gap between traditional Ayurveda and modern wellness. Their high-quality ingredients and ethical practices make them a trustworthy choice for those looking to embrace a healthier lifestyle."</p>
            </div>
          </div>
          <div className="col-md-4 cart-font">
            <div className="card  border-0 p-3 ">
              <div className="mb-3">
                <div className=" row d-flex">
                  <div className="col-2 ">
                    <img
                      src={doctorIMg}
                      alt="doctorIMg"
                      className="rounded-circle "
                      width="40"
                      height="40"
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center"
                      }}
                    />
                  </div>
                  <div className="col-10">
                    <div className="d-flex" >
                      <h6 className=" text-size ms-2">Dr. Ananya Sharma,</h6>
                      <small className="text-muted dr-title">BAMS</small>
                    </div>
                    <img src={starImg}alt="starImg"className="ms-2"  />
                  </div>
                </div>

              </div>
              <p className="small text-dark ">"As an Ayurvedic doctor, I appreciate Amrutam’s commitment to purity and efficacy. Their herbal blends are thoughtfully crafted, ensuring maximum benefits for mind and body. I’ve personally seen positive results in my patients using their products."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
