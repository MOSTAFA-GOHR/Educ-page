import { useState } from "react";
import SectionHeader from "./sectionHeader";


function JoinUS(){
    const [inputEmail,setInputEmail] = useState("");
    const handleChange = (e)=>{
        setInputEmail(e.target.value);
    };
    const handlerSubmit = (e) =>{
        e.preventDefault();
    }
    return (
        <section id="join-us">
            <div className="container">
                <div className="content">
                    <p className="practic">Practic Active</p>
                    <h3>JOIN US</h3>
                    <p className="description">
                        Have Question Or Need Assistance? Reach
                Out Our Time We Are Here To Help And Ensure You Have The Best Experience Possible
                    </p>
                    <form onSubmit={handlerSubmit}>
                        <input value={inputEmail} onChange={handleChange} type="email" placeholder="Enter Your Email" name="email" />
                        <input type="submit" />
                    </form>
                </div>
            </div>
        </section>
    );
}

export default JoinUS;