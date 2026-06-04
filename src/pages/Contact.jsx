import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <main className="page">
      <Navbar />

      <section className="section contact">
        <span className="section-label">ΕΠΙΚΟΙΝΩΝΙΑ</span>
        <h2>Ας συνεργαστούμε</h2>

        <form>
          <input type="text" placeholder="Ονοματεπώνυμο" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Τηλέφωνο" />
          <textarea placeholder="Γράψε το μήνυμά σου"></textarea>
          <button type="submit">Αποστολή</button>
        </form>
      </section>

      <Footer />
    </main>
  );
}

export default Contact;