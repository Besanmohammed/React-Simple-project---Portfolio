
function Experience (){
    return(
        <>
        <section>
        <div className="expe" id="experience">
            <div className="container-expe">
                <h1 className="title">My <span style={{color:"rgb(42, 41, 41)"}}>Experience</span></h1>
                <div className="exper-list">
                    <div>
                    <i className='bx bx-code' style={{color:"rgb(106, 105, 105)"}}  ></i>
                    <h2>Front-end Development  </h2>
                    <ul style={{textAlign:"left"}}>
                        <li>Develop and design interactive web interfaces using HTML, CSS, JavaScript, and 
                        Bootstrap. </li>
                        <li>Building dynamic components using React.js. </li>
                        <li>Design websites compatible with various devices using Media Queries, Flexbox, and Grid. </li>
                        </ul>
                </div>
                <div>
                    <i className='bx bx-chalkboard' style={{color:"rgb(106, 105, 105)"}} ></i>
                    <h2>Code instructor</h2>
                    <ul style={{textAlign:"left"}}>
                        <li>Teaching children from 8 to 14 years old the basics of programming in Python. </li>
                        <li>Learn about the eduBlocks website and how to log in and apply projects to it. </li>
                        <li>How to create a conversation between the computer and the user</li>
                        </ul>
                </div>
                </div>
            </div>
        </div>
    </section>
        </>
    )
}
export default Experience;