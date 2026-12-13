import PropTypes from "prop-types";

interface StatBadgeProps {
    label: string;
    value: string | number;
}

export default function StatBadge({ label, value }: StatBadgeProps) {
    return (
        <div className="stat-badge">
            <p>{label}</p>
            <h3>{value}</h3>
        </div>
    );
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
    ]).isRequired,
};

