import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { MdCopyright } from "react-icons/md";



function Footer(){
    return(
        <footer id="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="social">
                        <h3>Get In Touch</h3>
                        <p>Lorem ipsum dolor sit amet consectetu</p>
                        <div className="links">
                            <span className="face"><FaFacebook /></span>
                            <span className="twitter"><FaTwitter /></span>
                            <span className="insta"><FaInstagram /></span>
                        </div>
                    </div>
                    <div className="company-info">
                        <h3>Company Info</h3>
                        <ul>
                            <li><a href="#">About US</a></li>
                            <li><a href="#">Carrier</a></li>
                            <li><a href="#">We Are Hiring</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>
                    <div className="features">
                        <h3>Features</h3>
                        <ul>
                            <li>Business Marketing</li>
                            <li>User Analysis</li>
                            <li>Live Chat</li>
                            <li>Support</li>
                        </ul>
                    </div>
                    <div className="resources">
                        <h3>Resources</h3>
                        <ul>
                            <li>IOS & Android</li>
                            <li>Watch A Demo</li>
                            <li>Customers</li>
                            <li>API</li>
                        </ul>
                    </div>
                </div>
                <p className="copy-right"><MdCopyright /> | 2025 By <span>Mostafa Gohr</span> </p>
            </div>
        </footer>
    );
}

export default Footer