import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page">
      <Navbar />

      <section className="hero">
        <div className="hero-text">
          <span className="tag">Τεχνολογία • Αξιοπιστία • Ασφάλεια</span>

          <h1>
            Τεχνικές <span>λύσεις</span> για <br />
            επιχειρήσεις & ιδιώτες
          </h1>

          <p>
            Κατασκευή εφαρμογών, websites, επισκευές Η/Υ και κινητών,
            δίκτυα και εγκατάσταση καμερών ασφαλείας.
          </p>

          <div className="buttons">
            <Link to="/projects" className="primary">Δες τη δουλειά μου →</Link>
            <Link to="/services" className="secondary">Οι υπηρεσίες μου ▦</Link>
          </div>

          <div className="features">
            <div><span>🚀</span><b>Γρήγορες λύσεις</b><small>Άμεση ανταπόκριση</small></div>
            <div><span>🛡️</span><b>Ασφάλεια</b><small>Προτεραιότητα</small></div>
            <div><span>⚙️</span><b>Εμπειρία</b><small>Ποιοτική εργασία</small></div>
          </div>
        </div>

        <div className="visual">
          <div className="blue-glow"></div>
          <img src="/robot.png" alt="Robot" />
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;