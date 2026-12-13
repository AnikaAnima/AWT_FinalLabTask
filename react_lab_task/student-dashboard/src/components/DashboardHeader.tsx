import PropTypes from "prop-types";

interface DashboardHeaderProps {
    title: string;
    tagline: string;
}

export default function DashboardHeader({title,tagline}: DashboardHeaderProps) {

    return (
        <header className="dashboard-header">

            <div className="header-content">
                <h1>{title}</h1>
                <p>{tagline}</p>
            </div>

            <nav>
                <a href="#">Home</a>
                <a href="#">Students</a>
                <a href="#">Courses</a>
                <a href="#">About</a>
            </nav>

        </header>
    );
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
};

