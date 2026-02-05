export default function Culture() {
    const values = [
        { title: "Stay Curious, Stay Hungry", desc: "We explore fearlessly, keep learning, and chase bold possibilities." },
        { title: "Be Better Every Day", desc: "We grow through curiosity, reflection, and continuous improvement." },
        { title: "Challenge the Ordinary", desc: "We push past assumptions and reimagine what's possible." },
        { title: "Own the Outcome", desc: "We take responsibility end-to-end and deliver with pride and integrity." },
        { title: "Thrive Together, Win Together", desc: "We collaborate openly, uplift each other, and celebrate collective success." },
        { title: "Build for Tomorrow", desc: "We design, decide, and innovate with long-term thinking, creating value that lasts." }
    ];

    return (
        <section className="section-container dark-bg">
            <h2>A Culture Built to Inspire Brilliance</h2>
            <div className="culture-grid">
                {values.map((val, index) => (
                    <div key={index} className="culture-card">
                        <h3>{val.title}</h3>
                        <p>{val.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
