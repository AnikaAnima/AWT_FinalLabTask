import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import "./App.css";

function App() {

    const students = [
        {
            name: "Anika",
            id: "2023-1-60-001",
            gpa: 3.85,
            major: "Computer Science",
            courses: ["React", "Database", "AI"],
        },
        {
            name: "Rahim Ahmed",
            id: "2023-1-60-002",            
            gpa: 3.72,
            major: "Software Engineering",
            courses: ["Java", "React", "Networking"],
        },
        {
            name: "Nusrat Jahan",
            id: "2023-1-60-003",
            gpa: 3.90,
            major: "Computer Science",
            courses: ["Python", "AI", "Machine Learning"],
        },
        {
            name: "Tanvir Hasan",
            id: "2023-1-60-004",
            gpa: 3.65,
            major: "Information Technology",
            courses: ["Web Development", "Database", "Networking"],
        },
    ];

    return (
        <div className="app-container">

            <DashboardHeader title="Student Dashboard"
                tagline="Manage students and academic performance"
            />

            <main className="dashboard-main">

                <section>
                    <h2>Dashboard Overview</h2>

                    <div className="stats-container">

                        <StatBadge
                            label="Total Students"
                            value={students.length}
                        />

                        <StatBadge
                            label="Average GPA"
                            value="3.78"
                        />

                        <StatBadge
                            label="Total Courses"
                            value={12}
                        />

                    </div>
                </section>

                <section className="students-section">

                    <h2>Student Information</h2>

                    <div className="students-container">

                        {students.map((student) => (
                            <StudentCard
                                key={student.id}
                                {...student}
                            />
                        ))}

                    </div>

                </section>

                <section>

                    <h2>Academic Performance</h2>

                    <div className="stats-container">

                        <StatBadge
                            label="Average GPA"
                            value="3.78"
                        />

                        <StatBadge
                            label="Completed Credits"
                            value={90}
                        />

                    </div>

                </section>

            </main>

        </div>
    );
}

export default App;