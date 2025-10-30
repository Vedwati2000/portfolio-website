import Library from '../assets/Library.png'
import MovieSearch from '../assets/MovieSearch.png'
import OperatingSystem from '../assets/OperatingSystem.png'


function ProjectSection() {
  const projects = [
    {
      title: "Movie Search",
      description: "Short description of Project 1 highlighting key features.",
      link: "movie-search-upm5-git-main-vedwati-pradhans-projects.vercel.app",
      image: MovieSearch,
    },
    {
      title: "Operating System",
      description: "Short description of Project 3 highlighting key features.",
      link: "operating-system-seven.vercel.app",
      image: OperatingSystem,
    },
    {
      title: "Library",
      description: "Short description of Project 3 highlighting key features.",
      link: "vedwati2000.github.io/library/",
      image: Library,
    }
  ];

  return (
   <div>
     <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="mb-3">My Projects</h2>
        <p className="mb-5 text-muted">
          A showcase of my work demonstrating creativity and technical skills.
        </p>

        <div className="row">
          {projects.map((project, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <img 
                  src={project.image} 
                  className="card-img-top" 
                  alt={project.title} 
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary mt-auto"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
   </div>
  );
}

export default ProjectSection;
