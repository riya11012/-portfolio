import Reveal from "./Reveal";

const CARDS = [
  
  {
    title: "The Ultimate React Course 2025",
    sub: "Udemy · August 2025",
    body: "Certificate of completion.",
  },
  {
    title: "Flutter Development Workshop",
    sub: "KET's V. G. Vaze College · January 2025",
    body: "Hands-on workshop certification.",
  },
  {
    title: "Research Paper Presentation",
    sub: "Fashion I-S-T-A-S National Conference",
    body: 'Presented "Evolution of AI in Cosmetology."',
  },
];

export default function Education() {
  return (
    <section id="education">
      <Reveal className="section-head">
        <div className="tag">// EDUCATION &amp; CERTIFICATIONS</div>
        <h2>Some paperwork, for the record</h2>
      </Reveal>
      <Reveal className="cards-row">
        {CARDS.map((card) => (
          <div className="info-card" key={card.title}>
            <h4>{card.title}</h4>
            <div className="sub">{card.sub}</div>
            <p>{card.body}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
