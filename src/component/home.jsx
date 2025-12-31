import '../App.css'
import {cardData} from '../data'
import Card from './card'
function Home(){
    return(
        <section id="home">
            <div className="container">
                <div className="home-header">
                    <span>JOIN US</span>
                    <h1>Best Way To learn and improve yourself </h1>
                    <p>We Know That You Want To Expert In Your Field & We Will Help You To Act You Objective  </p>
                    <a href="#" className="btn btn-quote">Get Quote Now</a>
                    <a href="#"className="btn btn-learn">Learn More</a>
                </div>
                <div className="cards-box">
                    {cardData.map((card)=>{
                        const {id,title,image,discription,color,bgColor} = card
                        return <Card key={id} title={title} image={image} discription={discription} color={color} bgColor={bgColor} />
                    })}
                </div>
            </div>
        </section>
    )
}


export default Home