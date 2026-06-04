import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <main className="page">
      <Navbar />

      <section className="section about">
        <span className="section-label">ΣΧΕΤΙΚΑ ΜΕ ΕΜΕΝΑ</span>
        <h2>Ποιος είμαι</h2>

        <p>
          Ασχολούμαι με τεχνικές λύσεις για ιδιώτες και επιχειρήσεις,
          προσφέροντας υπηρεσίες σε εφαρμογές, ιστοσελίδες, επισκευές,
          δίκτυα και συστήματα ασφαλείας.
        </p>

        <p>
          Στόχος μου είναι κάθε εργασία να γίνεται σωστά, καθαρά,
          αξιόπιστα και με βάση τις πραγματικές ανάγκες του πελάτη.
        </p>
      </section>

      <Footer />
    </main>
  );
}

export default About;