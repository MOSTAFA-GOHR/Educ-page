import '../App.css'
function SectionHeader({title,description}){
    return(
        <div className="section-header">
            <span>Practice Advice</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
}

export default SectionHeader