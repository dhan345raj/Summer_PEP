import './cardComponent.css';

function CourseCard(props) {
    return (
        <div className="card">
            <img src={props.image} alt="Course Image" />
            <div className="card-body">
                <h3 className="card-title">{props.title}</h3>
                <p className="card-instructor">By {props.instructor}</p>
                <div className="card-footer">
                    <span className="card-price">${props.price}</span>
                    <span className="card-level">{props.level}</span>
                </div>
            </div>
        </div>
    )
}

export default CourseCard;