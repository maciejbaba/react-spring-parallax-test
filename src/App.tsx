import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import { JSX, MouseEvent } from "react";
import "./App.css";

function App(): JSX.Element {
  return (
    <div className="App">
      <Parallax
        pages={3}
        style={{ 
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        }}
      >

        <ParallaxLayer
          offset={0}
          speed={0.2}
          style={{
            opacity: 0.3,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              left: "10%",
              top: "20%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "200px",
              height: "200px",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              right: "15%",
              top: "60%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "150px",
              height: "150px",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              left: "70%",
              top: "10%",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer
          offset={0}
          speed={0.5}
          style={{
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "100px",
              height: "100px",
              background: "#FF6B6B",
              borderRadius: "10px",
              transform: "rotate(45deg)",
              left: "20%",
              top: "40%",
              opacity: 0.8,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "80px",
              height: "80px",
              background: "#4ECDC4",
              borderRadius: "50%",
              right: "25%",
              top: "25%",
              opacity: 0.8,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "120px",
              height: "120px",
              background: "#FFE66D",
              borderRadius: "20px",
              left: "60%",
              top: "70%",
              opacity: 0.8,
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer
          offset={0}
          speed={0.8}
          style={{
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "60px",
              height: "60px",
              background: "#FF8A65",
              borderRadius: "50%",
              left: "30%",
              top: "15%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "40px",
              height: "40px",
              background: "#BA68C8",
              borderRadius: "50%",
              right: "40%",
              top: "80%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "80px",
              height: "80px",
              background: "#4DB6AC",
              borderRadius: "50%",
              left: "80%",
              top: "45%",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer
          offset={0}
          speed={1.2}
          style={{
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "30px",
              height: "30px",
              background: "#F06292",
              borderRadius: "50%",
              left: "15%",
              top: "70%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "25px",
              height: "25px",
              background: "#FFB74D",
              borderRadius: "50%",
              right: "20%",
              top: "35%",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "35px",
              height: "35px",
              background: "#81C784",
              borderRadius: "50%",
              left: "75%",
              top: "20%",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer
          offset={0}
          speed={0.1}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "4rem",
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                marginBottom: "1rem",
                fontWeight: "bold",
              }}
            >
              React Spring Parallax
            </h1>
            <p
              style={{
                fontSize: "1.5rem",
                textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                opacity: 0.9,
              }}
            >
              Scroll to see elements move at different speeds
            </p>
          </div>
        </ParallaxLayer>

        <ParallaxLayer
          offset={0}
          speed={-0.1}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            paddingBottom: "5%",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "3rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <div
              className="card"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                padding: "2rem",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "white",
                textAlign: "center",
                minWidth: "200px",
              }}
              onMouseEnter={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1.05) translateY(-10px)";
                target.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1) translateY(0)";
                target.style.boxShadow = "none";
              }}
            >
              <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>
                Fast Elements
              </h3>
              <p>These move quickly when you scroll</p>
            </div>

            <div
              className="card"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                padding: "2rem",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "white",
                textAlign: "center",
                minWidth: "200px",
              }}
              onMouseEnter={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1.05) translateY(-10px)";
                target.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1) translateY(0)";
                target.style.boxShadow = "none";
              }}
            >
              <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>
                Slow Elements
              </h3>
              <p>These move slowly creating depth</p>
            </div>

            <div
              className="card"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                padding: "2rem",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "white",
                textAlign: "center",
                minWidth: "200px",
              }}
              onMouseEnter={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1.05) translateY(-10px)";
                target.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e: MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLDivElement;
                target.style.transform = "scale(1) translateY(0)";
                target.style.boxShadow = "none";
              }}
            >
              <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>
                Background
              </h3>
              <p>Static elements for reference</p>
            </div>
          </div>
        </ParallaxLayer>

        <ParallaxLayer
          offset={1}
          speed={0.5}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
          }}
        >
          <div>
            <h2 style={{ fontSize: "3rem", marginBottom: "2rem" }}>
              Keep Scrolling
            </h2>
            <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
              Notice how the elements move at different speeds
            </p>
          </div>
        </ParallaxLayer>

        <ParallaxLayer
          offset={2}
          speed={0.3}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            textAlign: "center",
          }}
        >
          <div>
            <h2 style={{ fontSize: "3rem", marginBottom: "2rem" }}>
              Parallax Magic
            </h2>
            <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
              Different layers create depth and motion
            </p>
          </div>
        </ParallaxLayer>
      </Parallax>
    </div>
  );
}

export default App;
