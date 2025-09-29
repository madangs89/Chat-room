
      import React from "react";
      import { useCurrentFrame, interpolate } from "remotion";

      export const DynamicVideo = () => {
        const frame = useCurrentFrame();

        // Flickering light effect
        const flicker = Math.sin(frame / 5) > 0 ? 1 : 0.5;

        // Background transitions (dark night to eerie glow)
        const backgroundColor = frame < 50
          ? "#000000"
          : frame < 100
          ? "#2c2c2c"
          : "#3e3e3e";

        // Girl dream fade in (starts appearing around frame 60)
        const dreamOpacity = interpolate(frame, [60, 90], [0, 1], {
          extrapolateRight: "clamp"
        });

        // Final reveal glow (last 30 frames)
        const glow = interpolate(frame, [120, 149], [0, 1], {
          extrapolateRight: "clamp"
        });

        return (
          <div
            style={{
              flex: 1,
              backgroundColor,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <h1
              style={{
                fontSize: 50,
                color: "white",
                opacity: flicker,
              }}
            >
              🌑 A Silent Night...
            </h1>

            <p
              style={{
                fontSize: 28,
                color: "#f8f8f8",
                marginTop: 20,
                opacity: dreamOpacity,
              }}
            >
              👧 A girl dreams... unaware of what's near.
            </p>

            <div
              style={{
                marginTop: 30,
                width: 200,
                height: 200,
                borderRadius: 100,
                backgroundColor: "#ff0055",
                opacity: glow,
                boxShadow: `0 0 40px rgba(255,0,85,${glow})`,
              }}
            >
              {/* Glow ball or symbol */}
            </div>
          </div>
        );
      };
    