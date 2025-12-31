import '../App.css'

function Card({title,discription,image,color,bgColor}){
    return (
        <div className="card" >
            <span className="img" style={{color:color,backgroundColor:bgColor}}>{image}</span>
            <h3>{title}</h3>
            <p>{discription}</p> 
        </div>
    )
};

export default Card