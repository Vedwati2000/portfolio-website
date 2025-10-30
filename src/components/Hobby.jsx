import React from "react";

function Hobby() {
    const hobbies = [
        { id: 1, title: "Singing 🎵", description: "I love singing songs in my free time.", icon: "🎤" },
        { id: 2, title: "Gardening 🌱", description: "I enjoy growing plants and flowers.", icon: "🌿" },
        { id: 3, title: "Reading 📚", description: "Books are my escape and learning source.", icon: "📖" },
        { id: 4, title: "Coding 💻", description: "I love building websites and apps.", icon: "👩‍💻" },
    ];

    return (
        <div>
            <section className="py-5" style={{ backgroundColor: "#d4edda" }}>
                <div className="container text-center">
                    <h1 className="fw-bold text-success mb-4">My Hobbies & Interests</h1>
                    <p className="text-muted mb-5">Here are some of the things I love doing in my free time.</p>

                    <div className="row g-4 justify-content-center">
                        {hobbies.map((hobby) => (
                            <div key={hobby.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                <div className="card shadow-sm h-100 border-0">
                                    <div className="card-body text-center">
                                        <div className="display-4 mb-3">{hobby.icon}</div>
                                        <h5 className="card-title fw-semibold">{hobby.title}</h5>
                                        <p className="card-text text-secondary">{hobby.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Hobby;
