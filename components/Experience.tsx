import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience">
      <Reveal className="section-head">
        <div className="tag">// EXPERIENCE</div>
        <h2>Where I&apos;ve been working</h2>
        <p>Hands-on time building real systems for a real client.</p>
      </Reveal>
      <Reveal className="log">
        <div className="log-entry">
          <div className="log-head">
            <h3>Digital Wallet App</h3>
            <span className="log-date">Sep 2025</span>
          </div>
          <p className="log-role">AJM Dynamics Consulting</p>
          <ul>
            <li>
              Built a secure Digital Wallet System to automate copay card
              distribution for clinical trial participants.
            </li>
            <li>
              Developed the frontend with Next.js, React, TypeScript, and
              Tailwind CSS.
            </li>
            <li>
              Shipped fully mobile-responsive dashboards (Wallet Invites,
              Site Coordinator, Admin, Clinical Trials, Users), turning
              Confluence user stories into working features and designing
              optimized PostgreSQL schemas in DBeaver.
            </li>
            <li>
              Achieved an 80% reduction in paper-based processes, improving
              operational efficiency.
            </li>
          </ul>
        </div>
        <div className="log-entry">
          <div className="log-head">
            <h3>Document Segregation &amp; Cloud Migration</h3>
            <span className="log-date">Jan 2025</span>
          </div>
          <p className="log-role">AJM Dynamics Consulting</p>
          <ul>
            <li>
              Designed and built a .NET/C# migration framework to transfer
              100,000+ documents from on-premise SharePoint to AWS S3
              without impacting live Dynamics 365 CRM operations.
            </li>
            <li>
              Built a utility to identify and extract document locations
              linked to CRM entities and records in SharePoint.
            </li>
            <li>
              Developed a properties-extraction utility capturing file
              details (name, size, type, URL) for accurate migration
              planning and validation.
            </li>
            <li>
              Implemented structured storage in AWS S3 (Entity → Record →
              Files), improving document organization and retrieval
              efficiency.
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
