import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "./Projects";

function ProjectDetails() {
  const { projectId } = useParams();

  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="page">
        <Navbar />

        <section className="section">
          <h2>Το project δεν βρέθηκε</h2>
          <Link className="primary" to="/projects">
            Πίσω στα Projects
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="page">
      <Navbar />

      <section className="section project-details">
        <Link className="back-link" to="/projects">
          ← Πίσω στα Projects
        </Link>

        <span className="section-label">{project.category}</span>
        <h2>{project.title}</h2>

        <img className="detail-main-img" src={project.image} alt={project.title} />

        <p>{project.details}</p>

        <h3>Gallery</h3>

        <div className="detail-gallery">
          {project.gallery.map((image, index) => (
            <img key={index} src={image} alt={`${project.title} ${index + 1}`} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ProjectDetails;