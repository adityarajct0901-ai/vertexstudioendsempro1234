const services = [
  {
    title: 'Web Design',
    desc: 'Structured interfaces with clear hierarchy, readable type, and strong contrast.',
    img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Frontend Development',
    desc: 'Reusable React components paired with maintainable CSS and smooth navigation.',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Brand Strategy',
    desc: 'Consistent color palettes, visual tone, and layout systems tailored to your brand.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="wrap">
        <div className="section-title">
          <h2>Services</h2>
          <p>What we bring to every project from concept to launch.</p>
        </div>
        <div className="services-grid">
          {services.map((item) => (
            <div className="service-box" key={item.title}>
              <img src={item.img} alt={item.title} />
              <div className="service-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}