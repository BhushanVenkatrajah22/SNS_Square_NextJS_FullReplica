export default function DesignThinking() {
    const steps = [
        { title: "Empathize", desc: "Understand users' needs and challenges." },
        { title: "Define", desc: "Clearly state the core problem to solve." },
        { title: "Ideate", desc: "Generate a wide range of possible solutions." },
        { title: "Prototype & Test", desc: "Create quick models and validate with users to refine solutions." },
        { title: "Evolve & Scale", desc: "Refine and scale solutions for broader impact and adoption." }
    ];

    return (
        <section className="section-container">
            <h2>Our Design Thinking Framework</h2>
            <p style={{ textAlign: 'center', marginBottom: '2rem' }}>We leverage a 5-stage Design Thinking model across products and GCCs.</p>
            <div className="design-steps">
                {steps.map((step, index) => (
                    <div key={index} className="step-card">
                        <div className="step-number">{index + 1}</div>
                        <h3>{step.title}</h3>
                        <p>{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
