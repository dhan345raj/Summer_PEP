import CourseCard from "../../components/cardComponent/CardComponent";
import courses from "../../data/courses";
import './dashboard.css';

function Dashboard() {
    return (
        <div className="dashboard-page">
            <h1 className="page-title">Available Courses</h1>
            <div className="courses-grid">
                {courses.map(course => (
                    <CourseCard
                        key={course.id}
                        image={course.image}
                        title={course.title}
                        instructor={course.instructor}
                        price={course.price}
                        level={course.level}
                    />
                ))}
            </div>
        </div>
    )
}

export default Dashboard;