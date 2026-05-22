import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "SQL Translator",
    category: "NLP / Backend",
    tools: "Flask, Python, HuggingFace Gemma",
    image: "/images/placeholder.webp",
  },
  {
    name: "Email Spam Detection",
    category: "Machine Learning",
    tools: "Python, scikit-learn, Flask, DistilBERT, TF-IDF",
    image: "/images/placeholder.webp",
  },
  {
    name: "CI/CD Pipeline Automation",
    category: "DevOps",
    tools: "GitHub Actions, Docker, AWS, Python",
    image: "/images/placeholder.webp",
  },
  {
    name: "Infrastructure Provisioning",
    category: "DevOps / Cloud",
    tools: "Ansible, YAML, AWS, Linux",
    image: "/images/placeholder.webp",
  },
  {
    name: "System Reliability Dashboard",
    category: "SRE / Data",
    tools: "Python, Pandas, Tableau, Power BI",
    image: "/images/placeholder.webp",
  },
  {
    name: "Cloud Monitoring & Alerting",
    category: "SRE / Cloud",
    tools: "AWS CloudWatch, Python, GitHub Actions",
    image: "/images/placeholder.webp",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools & Technologies</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
