import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Science</h4>
                <h5>University of New Brunswick</h5>
              </div>
              <h3>2021 – 2025</h3>
            </div>
            <p>
              Graduated with a GPA of 3.7, earning a spot on the Dean's List in both 2023/24 and 2024/25.
              Gained strong foundations in algorithms, systems programming, databases, and software engineering.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Developer</h4>
                <h5>IBM Canada Ltd. – Fredericton, NB</h5>
              </div>
              <h3>Jan – Aug 2023</h3>
            </div>
            <p>
              Automated provisioning and configuration management using Ansible and YAML Playbooks,
              significantly reducing manual setup time. Deployed and tested AWS services for development
              pipelines, analyzed system logs to resolve performance issues, and monitored application
              health to support scaling decisions.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Site Reliability Engineer</h4>
                <h5>IBM Canada Ltd. – Markham, ON</h5>
              </div>
              <h3>Jan – Aug 2024</h3>
            </div>
            <p>
              Analyzed system performance metrics to identify reliability patterns and reduce downtime.
              Engineered and optimized CI/CD pipelines in GitHub Actions, automated incident reporting,
              and utilized data-driven methods to optimize cloud infrastructure performance across production environments.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Seeking New Opportunities</h4>
                <h5>Open to Work</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Actively looking for full-time roles in DevOps, Site Reliability Engineering, Cloud Infrastructure,
              or any IT-adjacent field where I can contribute, grow, and keep building great systems.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
