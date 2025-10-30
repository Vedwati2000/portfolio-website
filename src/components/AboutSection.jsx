
import myImage from '../assets/myImage.png';

function AboutSection() {
  return (
    <div>
      <section
        className="py-5"
        style={{
          backgroundColor: "#f0f4f8", 
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-5 text-center mb-4 mb-md-0">
              <img
                src={myImage}
                alt="Profile"
                className="img-fluid rounded border border-3 shadow-lg"
                style={{ maxWidth: "350px", maxHeight: "550px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-7">
              <h1 className="fw-bold text-primary mb-3">About Me</h1>
              <p className="lead text-dark">
                Hey there! I'm a passionate <strong>Web Developer</strong> who loves
                creating beautiful, responsive, and user-friendly websites.
                I'm skilled in <strong>HTML, CSS, JavaScript, and React</strong>,
                and I'm constantly learning new technologies to improve my craft.
              </p>

              <p className="text-secondary">
                When I'm not coding, I love exploring new tech trends, learning
                languages, and working on creative projects that challenge me to
                grow. My goal is to build impactful digital experiences that
                make people's lives easier and more enjoyable.
              </p>

              <h3 className="mt-4 mb-3 text-primary">My Skills</h3>
              <div className="d-flex flex-wrap gap-3">
                {[
                  { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                  { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                  { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                  { name: "Bootstrap", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg" },
                  { name: "Tailwind", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuF7o_QNyY4w0wWYb0R3bYbqjE-x3npu5ZQA&s" },
                ].map((skill, index) => (
                  <div className="text-center" style={{ width: "80px" }} key={index}>
                    <img
                      src={skill.src}
                      alt={skill.name}
                      className="img-fluid mb-1 border rounded p-1"
                      style={{ backgroundColor: "#fff", objectFit: "contain" }}
                    />
                    <p className="small">{skill.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutSection;

