import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const projects = [
  {
    id: "website-epixeirisis",
    image: "/projects/project1.jpg",
    icon: "🌐",
    category: "Websites",
    title: "Website Επιχείρησης",
    text: "Κατασκευή επαγγελματικής ιστοσελίδας παρουσίασης υπηρεσιών.",
    details:
      "Αναλυτική κατασκευή επαγγελματικής ιστοσελίδας για επιχείρηση, με μοντέρνο design, responsive εμφάνιση, σελίδες υπηρεσιών και φόρμα επικοινωνίας.",
    gallery: ["/projects/project1.jpg", "/projects/project1-2.jpg", "/projects/project1-3.jpg"],
  },
  {
    id: "egkatastasi-kameron",
    image: "/projects/project2.jpg",
    icon: "📹",
    category: "Κάμερες Ασφαλείας",
    title: "Εγκατάσταση Καμερών",
    text: "Τοποθέτηση και ρύθμιση συστήματος καμερών ασφαλείας.",
    details:
      "Τοποθέτηση καμερών ασφαλείας, ρύθμιση καταγραφικού, σύνδεση με κινητό και απομακρυσμένη παρακολούθηση.",
    gallery: ["/projects/project2.jpg", "/projects/project2-2.jpg"],
  },
  {
    id: "episkeyi-gaming-pc",
    image: "/projects/project3.jpg",
    icon: "💻",
    category: "Επισκευές",
    title: "Επισκευή Gaming PC",
    text: "Καθαρισμός, αναβάθμιση και βελτιστοποίηση υπολογιστή.",
    details:
      "Καθαρισμός υπολογιστή, αλλαγή θερμοαγώγιμης πάστας, έλεγχος θερμοκρασιών, αναβάθμιση RAM/SSD και βελτιστοποίηση συστήματος.",
    gallery: ["/projects/project3.jpg", "/projects/project3-2.jpg"],
  },
  {
    id: "mobile-app",
    image: "/projects/project4.jpg",
    icon: "📱",
    category: "Mobile Apps",
    title: "Mobile App",
    text: "Σχεδίαση και ανάπτυξη εφαρμογής για κινητές συσκευές.",
    details:
      "Δημιουργία mobile εφαρμογής με καθαρό UI, εύκολη πλοήγηση και λειτουργίες προσαρμοσμένες στις ανάγκες του πελάτη.",
    gallery: ["/projects/project4.jpg", "/projects/project4-2.jpg"],
  },
  {
    id: "desktop-app",
    image: "/projects/project5.jpg",
    icon: "🖥️",
    category: "Desktop Apps",
    title: "Desktop App Διαχείρισης",
    text: "Εφαρμογή υπολογιστή για καθημερινή διαχείριση εργασιών.",
    details:
      "Desktop εφαρμογή για καταχώρηση πελατών, εργασιών, αναφορών και γρήγορη χρήση σε επαγγελματικό περιβάλλον.",
    gallery: ["/projects/project5.jpg"],
  },
  {
    id: "diktio-grafeiou",
    image: "/projects/project6.jpg",
    icon: "🛜",
    category: "Δίκτυα",
    title: "Δίκτυο Γραφείου",
    text: "Ρύθμιση router, switch και καλωδίωσης δικτύου.",
    details:
      "Εγκατάσταση και ρύθμιση δικτύου γραφείου με router, switch, WiFi κάλυψη και βασική ασφάλεια σύνδεσης.",
    gallery: ["/projects/project6.jpg"],
  },
];

const categories = [
  "Websites",
  "Mobile Apps",
  "Desktop Apps",
  "Επισκευές",
  "Δίκτυα",
  "Κάμερες Ασφαλείας",
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("Websites");

  const filteredProjects = projects.filter(
    (project) => project.category === activeCategory
  );

  return (
    <main className="page">
      <Navbar />

      <section className="section">
        <span className="section-label">PORTFOLIO</span>
        <h2>Projects</h2>

        <div className="flow-layout">
          <div className="flow-map">
            <div className="center-node">
              <span>⚡</span>
              <p>Projects</p>
            </div>

            {categories.map((category, index) => {
              const firstProject = projects.find(
                (project) => project.category === category
              );

              return (
                <button
                  key={category}
                  className={`flow-node node-${index + 1} ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                  title={category}
                >
                  <span>{firstProject?.icon}</span>
                </button>
              );
            })}
          </div>

          <div className="project-preview">
            <span className="project-category">{activeCategory}</span>
            <h3>Εργασίες στην κατηγορία</h3>

            <div className="project-scroll-cards">
              {filteredProjects.map((project) => (
                <Link
                  to={`/projects/${project.id}`}
                  className="mini-project-card"
                  key={project.id}
                >
                  <img src={project.image} alt={project.title} />

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.text}</p>
                    <span>Δες περισσότερα</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Projects;