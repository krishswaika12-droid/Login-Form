import React, { useState } from "react";
export default function Authform() {

    const [isLogin, setIsLogin] = useState()
    const [showContact, setShowContact] = useState(false)

    return (
        <div className="container">
            <div className="form-container">
            <button className="contact-toggle-btn" onClick={() => setShowContact(!showContact)}>{showContact? "Hide Contact":"Contact Developer"}</button>
            
            { showContact && (
            <div className="developer-contact">
                <p>Connect with Developer</p>
            <div className="contact-icons">
                <a href="Mail to: krishswaika12@gmail.com" title="Email me!!" onClick={() => alert("Mail to: krishswaika12@gmail.com")}><span>📧</span>Email Me</a>
                <a href="https://github.com/krishswaika12-droid" target="blank" rel="noreferrer" title="Github"><span>💻</span> GitHub</a>
                <a href="https://www.linkedin.com/in/krish-swaika-796709379/" target="blank" rel="noreferrer" title="Linkedin"><span>🔗</span> LinkedIn</a>
            </div>
            </div>
)}



                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>Sign-up</button>
                </div>
                {isLogin ? <>
                    <div className="form">
                        <h2>Login Form</h2>
                        <input type="email" placeholder="Email Adress"></input>
                        <input type="password" placeholder="Password"></input>
                        <a href="/">Forgot password?</a>
                        <button>Login</button>
                        <p>Not a member?<a href="/" onClick={() => setIsLogin(false)}>Signup now</a></p>

                    </div>
                </> : <>
                <div className="form">
                    <h2>Signup form</h2>
                    <input type="email" placeholder="Email Adress"></input>
                    <input type="password" placeholder="Password"></input>
                    <input type="password" placeholder="Confirm Password"></input>
                    <button>Signup</button>
                </div>
                </>}

            </div>

        </div>

    )
}