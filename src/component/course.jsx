import { FaStar } from "react-icons/fa";
import { MdOutlineTimer } from "react-icons/md";
import { FaBookOpen } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";

function Course({img,department,title,rating,description,sales,price,discount,duration,lessons}){
    return(
        <div className="course-box">
            <span className="sale">Sales</span>
            <img className="img" src={img} alt={title} />
            <div className="content">
                <div className="data">
                    <p className="department">{department}</p>
                    <span className="rate"><FaStar />{rating}</span>
                </div>
                <div className="data-info">
                    <h3 className="title">{title}</h3>
                    <p className="description">{description}</p>
                    <p className="sales">{sales} salse</p>
                </div>
                <div className="cost">
                    <p className="price">{price}</p>
                    <p className="discount">{discount}</p>
                </div>
                <div className="details">
                    <p className="duration"><MdOutlineTimer />{duration}</p>
                    <p className="lesson"><FaBookOpen />{lessons}</p>
                </div>
                <a href="#">Learn More <FaArrowRight /></a>
                
            </div>
        </div>
    );
}

export default Course