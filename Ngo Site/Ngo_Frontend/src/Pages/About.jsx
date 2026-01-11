import React from 'react';

export default function About() {
    return (
        <div className="about-page">
            <div className="container">
                <h1>About Us</h1>
                
                <section className="mission">
                    <h2>Our Mission</h2>
                    <p>
                        We are dedicated to making a positive impact in our community through
                        meaningful initiatives and collaborative efforts.
                    </p>
                </section>

                <section className="values">
                    <h2>Our Values</h2>
                    <ul>
                        <li>Compassion and Empathy</li>
                        <li>Integrity and Transparency</li>
                        <li>Inclusivity and Diversity</li>
                        <li>Accountability and Excellence</li>
                    </ul>
                </section>

                <section className="team">
                    <h2>Our Team</h2>
                    <p>
                        Our dedicated team of professionals works tirelessly to achieve our mission
                        and create lasting change in the lives of those we serve.
                    </p>
                </section>
            </div>
        </div>
    );
}