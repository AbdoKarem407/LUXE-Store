  import "./StoreBenefits.css";
export default function BenefitCard({title , description , icon  }){
  
    return(
        <div className="card  card-box">
        <div className="card-body">
        <i className={`bi ${icon}`}></i>
        <h4 >{title}</h4>
        <p className="description">{description}</p>
        
        </div>
        </div>
    )
}