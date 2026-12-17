
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddSession() {
    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState("");
    const [reminderTime, setReminderTime] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/sessions",
                {
                    subject,
                    topic,
                    studyDate,
                    duration: Number(duration),
                    reminderTime
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Failed to add session"
            );
        }
    };

    return (
        <div className="auth-page">

            <header className="auth-header">
                <h1>Smart Study Planner</h1>
                <p>Create and manage your study sessions</p>
            </header>

            <main className="auth-container session-container">

                <section className="auth-card">

                    <div className="auth-heading">
                        <h2>Add Study Session</h2>
                        <p>Plan your next learning activity</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="auth-field">
                            <label>Subject Name</label>
                            <input
                                type="text"
                                placeholder="Example: JavaScript"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Study Topic</label>
                            <input
                                type="text"
                                placeholder="Example: React Basics"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Study Date</label>
                            <input
                                type="date"
                                value={studyDate}
                                onChange={(e) => setStudyDate(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Duration (Minutes)</label>
                            <input
                                type="number"
                                placeholder="Enter study duration"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                min="1"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Reminder Time</label>
                            <input
                                type="time"
                                value={reminderTime}
                                onChange={(e) => setReminderTime(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="auth-button">
                            Save Study Session
                        </button>

                        <button
                            type="button"
                            className="session-back-button"
                            onClick={() => navigate("/dashboard")}
                        >
                            Back to Dashboard
                        </button>

                    </form>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                </section>

            </main>
        </div>
    );
}

export default AddSession;
