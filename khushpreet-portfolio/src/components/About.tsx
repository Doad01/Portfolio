import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a Computer Science graduate from the University of New Brunswick (GPA: 3.7, Dean's List)
          with two years of industry experience at IBM Canada as a DevOps and Site Reliability Engineer.
          I'm passionate about automating infrastructure, building robust CI/CD pipelines, and leveraging
          cloud technologies to improve system reliability and deployment efficiency. Currently based in
          Fredericton, NB, I'm actively looking for opportunities in DevOps, SRE, Cloud Engineering,
          and related IT roles where I can keep pushing the boundaries of what great infrastructure looks like.
        </p>
      </div>
    </div>
  );
};

export default About;
