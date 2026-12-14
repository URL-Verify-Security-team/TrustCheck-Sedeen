// Team members and what each one worked on
const team = [
  { name: "Sedin", role: "Team leader", work: "Project structure, routing, home page and the link checker", color: "violet" },
  { name: "Yousef", role: "Front-end / UI", work: "Design, colors, navigation bar and the result card", color: "sun" },
  { name: "Haidy", role: "Learning pages", work: "Learn and Quiz pages, and the message analyzer", color: "pink" },
  { name: "Mohamed", role: "Check page and storage", work: "Check page, seller checker, report page and saving data", color: "mint" },
  { name: "Esraa", role: "Safety page", work: "Safety checklist and the tips text", color: "sun" },
  { name: "Nour", role: "Verify and screenshot", work: "Claim verification page and the screenshot tool", color: "violet" }
];

function About() {
  return (
    <div className="page">
      <h1>About TrustCheck</h1>

      <div className="card about-text">
        <p>
          Online scams are very common, and many people lose money because they do not know
          what to look for. TrustCheck does not only say "scam". It explains why something
          looks risky, so users can learn and protect themselves next time.
        </p>
        <p>
          This version is front-end only. The checks run in the browser using simple rules.
          In the future we want to add real APIs (domain age, reputation databases) and AI
          that can read screenshots.
        </p>
        <p className="tech-line">Built with React, React Router, Vite and plain CSS.</p>
      </div>

      <h2>The team</h2>
      <div className="team-grid">
        {team.map((member) => (
          <div key={member.name} className={"member-card " + member.color}>
            <h3>{member.name}</h3>
            <p className="member-role">{member.role}</p>
            <p>{member.work}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
