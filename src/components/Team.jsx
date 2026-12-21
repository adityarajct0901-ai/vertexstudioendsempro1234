const members = [
  {
    name: 'Rohan Sharma',
    role: 'Creative Director',
    bio: 'Handles layout direction, branding, and visual consistency.',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Meera Nair',
    role: 'Frontend Developer',
    bio: 'Builds responsive React components and keeps performance tight.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Arjun Verma',
    role: 'UI Designer',
    bio: 'Designs clean wireframes, typography scales, and page flows.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
];

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="wrap">
        <div className="section-title">
          <h2>Our Team</h2>
          <p>A small group focused on shipping thoughtful work.</p>
        </div>
        <div className="team-grid">
          {members.map((m) => (
            <div className="team-card" key={m.name}>
              <img src={m.img} alt={m.name} />
              <h3>{m.name}</h3>
              <span>{m.role}</span>
              <p>{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}