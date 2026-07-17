import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <Reveal className="about-text">
          <div className="section-head" style={{ marginBottom: 20 }}>
            <div className="tag">// ABOUT</div>
            <h2>Building things that hold up under real use</h2>
          </div>
          <p>
            I&apos;m a full-stack developer based in Mumbai with hands-on
            experience building web applications and AI-powered projects. I
            care about secure, high-performance apps — the kind that hold up
            in production, not just in a demo.
          </p>
          <p>
            Recently I&apos;ve been working on a CRM migration framework
            moving 100,000+ documents to the cloud, and a digital wallet
            system that replaced a fully paper-based process. On the side, I
            build with Gemini AI to make everyday tools — budgeting, code
            review — a little smarter.
          </p>
          <p>
            I hold a B.Sc. in Information Technology from KET&apos;s V. G.
            Vaze College, Mumbai, and I&apos;m always looking for the next
            thing to build end to end.
          </p>
          <div className="quote-block mono">
            <span className="quote-bug">// debug log</span>
            <p>Bugs are my friends.</p>
            <p>We meet often. I learn something new every time.</p>
          </div>
        </Reveal>

        <Reveal>
          <div id="skills">
            <div className="section-head" style={{ marginBottom: 20 }}>
              <div className="tag">// SKILLS</div>
              <h2>Tools of the trade</h2>
            </div>
            <div className="skill-group">
              <h4>Languages</h4>
              <div className="skill-pills">
                <span className="pill c1">HTML</span>
                <span className="pill c2">CSS</span>
                <span className="pill c3">JavaScript</span>
                <span className="pill c4">TypeScript</span>
                <span className="pill c5">C#</span>
              </div>
            </div>
            <div className="skill-group">
              <h4>Frameworks &amp; Libraries</h4>
              <div className="skill-pills">
                <span className="pill c3">React.js</span>
                <span className="pill c1">Next.js</span>
                <span className="pill c4">Node.js</span>
                <span className="pill c2">Express.js</span>
                <span className="pill c5">Tailwind CSS</span>
                <span className="pill c1">.NET</span>
              </div>
            </div>
            <div className="skill-group">
              <h4>Databases</h4>
              <div className="skill-pills">
                <span className="pill c3">PostgreSQL</span>
                <span className="pill c4">MongoDB</span>
              </div>
            </div>
            <div className="skill-group">
              <h4>Tools &amp; Platforms</h4>
              <div className="skill-pills">
                <span className="pill c2">Git &amp; GitHub</span>
                <span className="pill c5">AWS S3</span>
                <span className="pill c1">SharePoint</span>
                <span className="pill c3">Postman</span>
                <span className="pill c4">Jira</span>
                <span className="pill c2">Confluence</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
