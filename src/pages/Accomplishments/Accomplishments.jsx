import CountUp from "../../components/CountUp/CountUp.jsx";
import ProgressBar from "../../components/ProgressBar/ProgressBar.jsx";
import "./Accomplishments.css";

function Accomplishments() {
  return (
    <>
      <section className="stats-section">
        <div className="decorative-line">
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            style={{ overflow: "visible" }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0,160 C320,380 420,-60 720,120 C1020,300 1120,20 1440,160" />
          </svg>
        </div>

        <h1 className="page-title">My Accomplishments</h1>
        <div className="stats-container">
          <div className="stat-card">
            <h2 className="stat-title">My GPA</h2>
            <div className="stat-value">
              <CountUp
                from={0}
                to={4.25}
                separator=","
                direction="up"
                duration={2}
                className="count-up-text"
                delay={0}
              />
            </div>
            <p className="stat-desc">Cumulative across all 4 years</p>
          </div>
          <div className="stat-card">
            <h2 className="stat-title">Achieved</h2>
            <div className="stat-value big-text">2nd</div>
            <p className="stat-desc">
              In second year of Computer Science
              <br />
              (Artificial Intelligence) in the University of Hertfordshire
            </p>
          </div>
        </div>

      </section>
    </>
  );
}

export default Accomplishments;
