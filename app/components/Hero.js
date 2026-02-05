export default function Hero() {
    return (
        <section className="hero-section" style={{ backgroundImage: "url('/hero_bg.png')" }}>
            <div className="hero-content">
                <h1>A Culture that Evolves into Brilliance.</h1>
                <p>Redefining how enterprises innovate</p>
                <div className="hero-subtext">
                    SNS Square is redefining enterprise innovation by integrating Agentic AI into product engineering, talent acceleration, and intelligent GCC operations.
                    <br />
                    "We empower global organizations to automate, scale, and accelerate transformation with precision and measurable outcomes."
                </div>
                <div className="hero-grid">
                    <div className="hero-card">
                        <h3>Intelligent GCC (BOT)</h3>
                        <p>AI-enabled Build-Operate-Transfer model to set up and scale global teams</p>
                    </div>
                    <div className="hero-card">
                        <h3>AI-Driven Product Dev</h3>
                        <p>AI-powered product development for faster, smarter innovation.</p>
                    </div>
                    <div className="hero-card">
                        <h3>Staff Augmentation</h3>
                        <p>Flexible, on-demand tech talent to scale your team.</p>
                    </div>
                    <div className="hero-card">
                        <h3>Managed IT & AI Services</h3>
                        <p>End-to-end IT and AI management for secure, optimized operations.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
