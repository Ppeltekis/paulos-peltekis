import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";

const services = [
  ["📱", "Εφαρμογές Κινητών", "Ανάπτυξη εφαρμογών για Android και iOS."],
  ["💻", "Εφαρμογές Η/Υ", "Custom εφαρμογές για Windows και καθημερινές ανάγκες."],
  ["🌐", "Κατασκευή Websites", "Μοντέρνες, γρήγορες και responsive ιστοσελίδες."],
  ["🛠️", "Επισκευή Η/Υ & Κινητών", "Διάγνωση, επισκευή, καθαρισμός και αναβάθμιση συσκευών."],
  ["🔌", "Κατασκευή Δικτύων", "Δομημένη καλωδίωση, router, switch και WiFi κάλυψη."],
  ["📹", "Κάμερες Ασφαλείας", "Εγκατάσταση και ρύθμιση συστημάτων παρακολούθησης."],
];

function Services() {
  return (
    <main className="page">
      <Navbar />

      <section className="section">
        <span className="section-label">ΤΙ ΠΡΟΣΦΕΡΩ</span>
        <h2>Οι υπηρεσίες μου</h2>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service[1]}
              icon={service[0]}
              title={service[1]}
              text={service[2]}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Services;