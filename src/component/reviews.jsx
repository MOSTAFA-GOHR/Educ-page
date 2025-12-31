import { ratingData } from "../data";
import Review from "./review";
import SectionHeader from "./sectionHeader";


function Reviews(){
    return(
        <section id="section">
            <div className="container">
                <SectionHeader title="Each And Every Clinet Is Important" 
                description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
                Sit voluptas fugiat consequuntur ea aut labore culpa, 
                ipsam ut id similique! Aut placeat animi laudantium nam enim nihil a obcaecati 
                accusantium?"/>
                <div className="rating">
                    {
                        ratingData.map(rate =>{
                            const {id,rating,description,name,jobTitle,img} = rate;
                            return <Review key={id} rating={rating} description={description} name={name} 
                            jobTitle={jobTitle} img={img}/>
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default Reviews;