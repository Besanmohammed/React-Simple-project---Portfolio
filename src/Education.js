import Button from 'react-bootstrap/Button';
import Degree from './Degree Bachelors.pdf';
function Education() {
    return (
    <>
        <section>
        <div id="education">
            <div className="container-educ">
                <h1 className="title">My <span style={{color:"rgb(42, 41, 41)"}}>Education</span></h1>
                <div className="listeduc">
                    <div>
                    <i className='bx bxs-graduation' style={{color:"rgb(106, 105, 105)"}}  ></i>
                    <h2>Software engineering</h2>
                    <p>I obtained a Bachelor's degree in Software Engineering from Al-Hussein Bin Talal University with a very good grade in 2024.</p>
                <Button className='edubtn' href={Degree} download="">Download B degree</Button>
                </div>
                
                </div>
            </div>
        </div>
    </section>
            
    </>
    
);
}

export default Education;
