import ShapeGrid from "../../components/ShapeGrid/Shapegrid.jsx";
import AnimatedContent from "../../components/AnimatedContent/AnimatedContent.jsx";
import Card from "../../components/Card/Card.jsx";
import pfp from "../../assets/Screenshot_2026-01-13_000423.png";
import "./Home.css";

function Home() {
  const handleClick = () => {
    window.open("https://latchprivacy.net");
  };
  return (
    <div className="hero-section">
      <div className="grid-contain">
        <ShapeGrid
          speed={0.3}
          squareSize={40}
          direction="up"
          borderColor="#5a00ff"
          hoverFillColor="transparent"
          shape="square"
          hoverTrailAmount={1}
        />
      </div>

      <div className="card-wrap">
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={false}
          duration={2}
          ease="power3.out"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
          delay={0}
        >
          <div className="popup">
            <span className="dont-click">
              <button onClick={handleClick} aria-label="Don't click this">
                This
              </button>
              <span className="dont-click-label" aria-hidden="true">
                <svg
                  className="dont-click-arrow"
                  viewBox="0 0 40 12"
                  width="40"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M39 6H2" />
                  <path d="M8 1 2 6l6 5" />
                </svg>
                don't click this
              </span>
            </span>
          </div>
          <Card
            title="Halabalance"
            imgUrl={pfp}
            description="Senior Student, knows python, java, linux, likes coffee"
          />
        </AnimatedContent>
      </div>
    </div>
  );
}

export default Home;
