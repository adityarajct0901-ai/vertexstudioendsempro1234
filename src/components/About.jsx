export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="section-title">
          <h2>About Us</h2>
          <p>Thoughtful design and reliable development built for real users.</p>
        </div>
        <div className="about-row">
          <img
            className="about-img"
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
            alt="Studio team working together"
          />
          <div className="about-copy">
            <h3>Clean layouts backed by solid code</h3>
            <p>
              We partner with startups and local businesses to turn ideas into
              fast, well-structured websites that look sharp on every screen.
            </p>
            <p>
              Our workflow keeps things simple: clear typography, balanced
              spacing, and components that are easy to update as your product grows.
            </p>
            <ul className="about-list">
              <li>✓ Custom layouts built from scratch</li>
              <li>✓ Fast loading assets and clean React code</li>
              <li>✓ Consistent styling across every section</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}