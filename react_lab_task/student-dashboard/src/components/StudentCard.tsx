import PropTypes from "prop-types";
import CourseTag from "./CourseTag";

interface StudentCardProps {
    name: string;
    id: string;
    gpa: number;
    major: string;
    courses: string[];
}

export default function StudentCard({name,id,gpa,major,courses,}: StudentCardProps) {

    return (
        <div className="student-card">
            <div className="student-info">
                <div>
                    <h3>{name}</h3>
                    <p>ID: {id}</p>
                </div>

            </div>

            <div className="student-details">
                <p><strong>Major:</strong> {major}</p>
                <p><strong>GPA:</strong> {gpa}</p>
            </div>

            <div className="course-list">
                <h4>Enrolled Courses</h4>

                {courses.map((course, index) => (
                    <CourseTag
                        key={index}
                        courseName={course}
                        color="#dbeafe"
                    />
                ))}

            </div>

        </div>
    );
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired,
};

