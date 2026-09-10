import "./Projects.css";
import Thumbnail from "../../components/Thumbnail/Thumbnail.jsx";

function Projects() {
  return (
    <>
      <section className="projects-section">
        <h1 className="page-title">My Projects</h1>
        <h1 className="page-subtitle">Current and ongoing...</h1>
        <div className="thumbnails-section">
          <Thumbnail
            title="DoorEye"
            imgUrl="/doorEye/doorEYE-primary.png"
            description="
                        A budget ring doorbell using an esp-32 cam module

                        Features:

                        - Uses a ultrasonic sensor to detect if someone is near the door
                        - additionally uses the camera to detect motion using frame differentiation
                        - Use of ntfy.sh to send a push notification to your phone when someone is near the door

                        Components:
                        - ESP32 cam module
                        - Ultrasonic Sensor
                        - Breadboard
                        - a server for ntfy.sh (rasberry pi, old laptop, etc...)
                        
                        "
            tag="In Progress"
            tagColor="#D65108"
            logo={true}
          />
          <Thumbnail
            title="Mukis, kubernetes deployment made easy"
            imgUrl="/Mukis/mukis-logo-dark.png"
            description="
                        A program that creates a YAML deployment file easily using 1 line

                        Features:

                        - Supports (almost) all possible deployment cases
                        - customizable to your specific needs
                        - works on any enviroment

                        Example:

                        command: mukis web img= nginx rep= 3 port= 11
                        "
            tag="In Progress"
            tagColor="#D65108"
            logo={true}
            reverse={true}
          />
          <Thumbnail
            title="Freelancing/Client Work"
            imgUrl="/CozyUp.png"
            description="
                         Built and launched a client e-commerce store end-to-end (custom domain, Google Workspace email, theme setup). Integrated native Google and Meta OAuth sign-in via Google Cloud Console.
                        "
            tag="Complete"
            tagColor="#76B041"
            links={[
              { href: "https://cozyupegy.com", label: "Visit CozyUp" },
              { href: "https://themerhouse.com", label: "Visit The Mer House" },
            ]}
          />
          <Thumbnail
            title="Tamagotchi pet"
            imgUrl="/tamagotchi.png"
            description="
                        A small virtual pet simulator, can feed, play and make it rest. 
                        
                        Features:

                        - Complete hunger, energy and happiness system designed using real world time
                        - Full graphical user interface to see your pet
                        - Autosaves to data.dat whenever you close the app
                        - pet can talk using random words
                        - cooldown after feeding, playing or taking the pet to sleep
                        "
            tag="Complete"
            tagColor="#76B041"
            reverse={true}
            links={[
              {
                href: "https://github.com/Halabalance/Tomagachi",
                label: "View on GitHub",
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
export default Projects;
