
import type { student } from "../types/student";

export const studentData: student[] = [
    {
        id: 1,
        name: "Tanvir Hossain",
        avatar: "https://i.pravatar.cc/150?img=11",
        gpa: 3.78,
        major: "Computer Science",
        credits: 92,
        courses: [
            { name: "C++", color: "#dbeafe" },
            { name: "Web Development", color: "#dcfce7" },
            { name: "Operating Systems", color: "#fef3c7" }
        ]
    },
    {
        id: 2,
        name: "Samiha ",
        avatar: "https://i.pravatar.cc/150?img=45",
        gpa: 3.88,
        major: "Software Engineering",
        credits: 87,
        courses: [
            { name: "JavaScript", color: "#fce7f3" },
            { name: "Node.js", color: "#dcfce7" }
        ]
    },
    {
        id: 3,
        name: "Fahim Chowdhury",
        avatar: "https://i.pravatar.cc/150?img=14",
        gpa: 3.55,
        major: "Data Science",
        credits: 78,
        courses: [
            { name: "Python", color: "#dbeafe" },
            { name: "Data Mining", color: "#fef3c7" }
        ]
    }
];
