import '../App.css';
import timeOfIndia from '../assets/images/time-of-india.png';
import yourStory from '../assets/images/yourstory.png';
// import yourStory from '../assets/images/yourstory.png';
import nastTraveler from '../assets/images/traveler.png';
import livingEtc from '../assets/images/livingetc.png';
import yourFashion from '../assets/images/fashion.png';
import GQ from '../assets/images/GQ.png';
import lifeStyle from '../assets/images/lifeStyle.png';
import vogue from '../assets/images/vogue.png';
import forbes30 from '../assets/images/forbes30.png';
export const Features = () => {
    return (
        <>
            <div className="container-fluid feature-container text-center py-4">

                <div className="container">
                    <h2 className='text fs-3 fw-bold'>Featured</h2>
                    <p className='text-secondary'>Recognized and celebrated by leading publications – Amrutam in the spotlight!</p>
                    <div className=" d-flex  flex-wrap justify-content-between align-items-center">
                        <div className='col-auto'>
                            <img src={timeOfIndia} alt='timeOfIndia' width='95%' height='60px' />
                        </div>
                        <div className='col-auto'>
                            <img src={yourStory} alt='yourStory'width='95%' height='60px'   />
                        </div>
                        <div className='col-auto'>
                            <img src={nastTraveler} alt='nastTraveler'width='90%' height='45px'  />
                        </div>
                        <div className='col-auto'>
                            <img src={livingEtc} alt='livingEtc'width='95%' height='60px' />
                        </div>
                        <div className='col-auto'>
                            <img src={yourFashion} alt='yourFashion'width='95%' height='60px' />
                        </div>
                        <div className='col-auto'>
                            <img src={GQ} alt='GQ' width='70%' height='40px' style={{paddingTop:'0.3rem'}}/>
                        </div>
                        <div className='col-auto'>
                            <img src={lifeStyle} alt='lifeStyle' width='70%' height='45px' />
                        </div>
                        <div className='col-auto'>
                            <img src={vogue} alt='vogue' width='70%' height='35px' style={{paddingTop:'0.8rem'}}/>
                        </div>
                        <div className='col-auto'>
                            <img src={forbes30} alt='forbes30' width='50%' height='48px' />
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}