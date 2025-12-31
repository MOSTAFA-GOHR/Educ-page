import { MdStarRate } from "react-icons/md";


function Review({rating,description,name,jobTitle,img}){
    return(
        <div className="reviewer">
            <div className="info">
                <img src={img} alt="Not Found" />
                <div className="person-data">
                <h3 className="name">{name}</h3>
                <p>{jobTitle}</p>
                <span className="star">{rating} <MdStarRate /></span>
                </div>
            </div>
            <p className="description">{description}</p>
        </div>
    );
}

export default Review;