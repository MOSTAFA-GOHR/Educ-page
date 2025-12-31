import  '../App.css'
import { FaArrowRight } from "react-icons/fa";


function Header(){
    return(
        <>
        <header>
            <div className="container">
                <div className="nav">
                <div className="logo">
                    <a href="#">Educ Home</a>
                </div>
                <div className="links">
                    <ul>
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">Product</a>
                        </li>
                        <li>
                            <a href="#">Pricing</a>
                        </li>
                        <li>
                            <a href="#">Contact</a>
                        </li>
                    </ul>
                </div>
                <div className="account">
                    <a href="#">Login  </a>
                    <a href="#">JOIN US 
                        <FaArrowRight />
                    </a>
                </div>
            </div>
            </div>
        </header>
        </>
    )
}



export default Header