import Course from "./course";
import { courseData } from "../data";
import SectionHeader from "./sectionHeader";
import '../App.css'
function Courses(){
    return(
        <section id="courses">
            <div className="container">
                <SectionHeader title="Make Online Education Accessible" description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Optio neque quidem illo repellendus,inventore quia dolorem mollitia debitis nostrum at
                , vero consequuntur? Nobis, consectetur cupiditate et mollitia eos dolorum itaque!"/>
                <div className="courses-container">
                    {
                        courseData.map((course) =>{
                            const {id,img,department,title,rating,description,sales,price,discount,duration,lessons} = course;
                            return <Course key={id} img={img} department={department} title={title} rating={rating} 
                            description={description} sales={sales} discount={discount} price={price} duration={duration}
                            lessons={lessons} />
                        })
                    }
                </div>
            </div>
        </section>
    );
}

export default Courses