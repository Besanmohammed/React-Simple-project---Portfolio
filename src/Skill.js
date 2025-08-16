function Skill(){
    return(
        <>
        <div className="contskill">
        <h1 className="title">My <span style={{color:"rgb(42, 41, 41)"}}>Skills</span></h1>
    <section>
        <div className="container-skills" id="skills">
            <h1 className="head1">Technical Skills</h1>
            <div className="Programming-languages">
                <div className="lang-info"><i className='bx bxl-html5' style={{color:'#c54506'}} ></i>
                    <div className="lang">
                        <span>HTML</span>
                    </div>
                    <div className="lang-level html">
                        <span></span>
                    </div>
                </div>
                <div className="lang-info"><i className='bx bxl-css3' style={{color:'#1c66cc'}}></i>
                    <div className="lang">
                        <span>CSS</span>
                    </div>
                    <div className="lang-level css">
                        <span></span>
                    </div>
                </div>
                <div className="lang-info"><i className='bx bxl-javascript' style={{color:'#e7e134'}} ></i>
                    <div className="lang">
                        <span>JS</span>
                    </div>
                    <div className="lang-level js">
                        <span></span>
                    </div>
                </div>
                <div className="lang-info"><i className='bx bxl-c-plus-plus' style={{color:'#334762'}} ></i>
                    <div className="lang">
                        <span>C++</span>
                    </div>
                    <div className="lang-level cAddition">
                        <span></span>
                    </div>
                </div>
                <div className="lang-info"><i className='bx bxl-react' style={{color:'#70c5e9'}} ></i>
                    <div className="lang">
                        <span>React</span>
                    </div>
                    <div className="lang-level react">
                        <span></span>
                    </div>
                </div>
                <div className="lang-info"><i className='bx bxl-bootstrap' style={{color:'#8b53b2'}} ></i>
                    <div className="lang">
                        <span>Bootstrap</span>
                    </div>
                    <div className="lang-level bootstrap">
                        <span></span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </div>
        </>
    )
}
export default Skill;