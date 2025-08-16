function Contact(){
    return(
        <>
        <section className="contact" id="contact">
        <div className="contact-text">
                <h2>Contact <span style={{color:"rgb(42, 41, 41)"}}>Me</span></h2>
                <h4>Let's work together</h4>
                <div className="contact-list">
                    <li><i className='bx bx-envelope'></i> besan.mohammed3@yhaoo.com</li>
                    <li><i className='bx bx-phone' ></i> 012345678</li>
                </div>
                <div className="contact-icons">
                    <a href="https://www.facebook.com/share/1G12dL2ppC/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-facebook'></i></a>
                    <a href="https://www.linkedin.com/in/besan-mohammed-abu-jraiban-016aa52b2/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin'></i></a>
                </div>
            </div>
        <div className="contact-form">
            <form action="">
                <input type="text" placeholder="Enter your name" required />
                <input type="email" placeholder="Enter your email" required />
                
                <input type="text" placeholder="Enter your subject" />
                <textarea name="" id="" cols="40" rows="16" placeholder="Enter your message" required></textarea>

                <input type="submit" value="submit" className="btn" />
            </form>

        </div>
    </section>
        </>
    )
}
export default Contact;