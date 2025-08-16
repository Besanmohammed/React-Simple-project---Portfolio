function Service(){
    return(
        <>
        <section>
        <div className="services" id="services">
            <div className="container-serve">
                <h1 className="title">My <span style={{color:"rgb(42, 41, 41)"}}>Services</span></h1>
                <div className="services-list">
                    <div>
                    <i className='bx bx-code' style={{color:"rgb(106, 105, 105)"}}  ></i>
                    <h2>Front-end Developer</h2>
                    <p>I develop and design interactive web interfaces using HTML, CSS, JavaScript, and the Bootstrap framework. 
                        I build dynamic components with React.js and focus on creating 
                        responsive websites that are compatible with various devices using Media Queries, 
                        Flexbox, and Grid techniques to ensure a smooth and consistent user experience.</p>
                </div>
                <div>
                    <i className='bx bx-chalkboard' style={{color:"rgb(106, 105, 105)"}} ></i>
                    <h2>Code instructor</h2>
                    <p>I teach children aged 8 to 14 the basics of programming in Python.
                        I introduce them to the eduBlocks website, showing them how to log in and apply projects. 
                        I guide them through creating conversations between the computer and the user, building a calculator, 
                        drawing geometric shapes, calculating their area, and many other lessons.
                    </p>
                </div>
                </div>
            </div>
        </div>
    </section>
        </>
    )
}
export default Service;