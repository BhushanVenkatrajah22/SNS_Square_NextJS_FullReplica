export default function Leadership() {
    const leaders = [
        { name: "Deiva Thiru Dr. S.N. Subbramanian", role: "Founder", org: "SNS Square", img: "/chairman.png" },
        { name: "Dr. S. Rajalakshmi", role: "Co-Founder & CFO", org: "SNS Square", img: "/correspondent.png" },
        { name: "Nalin SNS", role: "Co-Founder & CEO", org: "SNS Square", img: "/td.png" }
    ];

    return (
        <section className="section-container">
            <h2>Leadership that inspires trust and growth</h2>
            <div className="leadership-grid">
                {leaders.map((leader, index) => (
                    <div key={index} className="leader-card">
                        <div className="leader-img-container">
                            <img src={leader.img} alt={leader.name} />
                        </div>
                        <h3>{leader.name}</h3>
                        <p className="role">{leader.role}</p>
                        <p className="org">{leader.org}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
