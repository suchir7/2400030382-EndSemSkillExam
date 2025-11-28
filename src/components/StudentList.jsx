import React, { useState, useEffect } from 'react';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error('Failed to fetch students');
                }
                const data = await response.json();
                setStudents(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="student-list-container">
            <h2>Student Details</h2>
            <div className="student-grid">
                {students.map((student) => (
                    <div key={student.id} className="student-card">
                        <h3>{student.name}</h3>
                        <p><strong>Email:</strong> {student.email}</p>
                        <p><strong>Website:</strong> {student.website}</p>
                        <p><strong>Company:</strong> {student.company.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentList;
