

function Courses(props) {
        return (
        <div className="card">
                <img src={props.image} alt="Course Thumbnail" />
                <h2>{props.name}</h2> {/* Replaced the image path with meaningful text */}
                <h2>{props.price}</h2>
               
        </div>
        );
}

export default Courses;
