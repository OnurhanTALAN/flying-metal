// Add helper to resolve asset URLs
const assetUrl = (relativePath) => new URL(relativePath, import.meta.url).href;

export const controlSurfaces = [
    {
        title: "aileron",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/aileron/aileron-0-degree.png"),
                video: false,
                description: "Ailerons are located at the trailing edge of each wing and control the aircraft's roll by generating differential lift. At 0°, the ailerons are in a neutral position, aligned with the wing surface, and no rolling motion occurs. This position is used during level flight when no roll input is needed."
            },
            {
                degree: 10,
                media: assetUrl("../assets/aileron/aileron-10-degree.mp4"),
                video: true,
                description: "At 10° deflection, one aileron rises while the other lowers, causing the aircraft to roll gently. This is used during shallow coordinated turns, with minimal drag and minor adverse yaw that can be corrected with rudder input."
            },
            {
                degree: 25,
                media: assetUrl("../assets/aileron/aileron-25-degree.mp4"),
                video: true,
                description: "Ailerons at 25° create a strong rolling effect. The roll rate increases significantly, which is useful for rapid banking maneuvers. However, this also increases drag asymmetrically and requires more rudder input for coordination."
            }
        ]
    },
    {
        title: "elevator",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/elevator/elevator-0-degree.png"),
                video: false,
                description: "The elevator is attached to the horizontal stabilizer and is responsible for pitch control. At 0°, it is aligned with the stabilizer, resulting in level flight with no pitch change. This configuration is common during cruise."
            },
            {
                degree: 15,
                media: assetUrl("../assets/elevator/elevator-15-degree.mp4"),
                video: true,
                description: "At 15°, the elevator deflects upward, pushing the tail down and raising the nose. This increases the angle of attack, which generates more lift and allows the aircraft to climb or reduce its descent rate."
            },
            {
                degree: 25,
                media: assetUrl("../assets/elevator/elevator-25-degree.mp4"),
                video: true,
                description: "Elevator deflection to 25° causes a significant pitch-up motion. This is typically used during steep climbs or landing flare. The increased angle of attack also raises drag and stall risk, so it must be applied carefully."
            }
        ]
    },
    {
        title: "inboard flap",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/inboard-flap/inboard-flap-0-degree.png"),
                video: false,
                description: "Inboard flaps are high-lift devices located closer to the fuselage. At 0°, the flaps are fully retracted, maintaining a clean wing profile with minimal drag. This is the normal position during cruise and high-speed flight."
            },
            {
                degree: 20,
                media: assetUrl("../assets/inboard-flap/inboard-flap-20-degree.mp4"),
                video: true,
                description: "At 20°, the flap extends and increases both lift and drag. It enables stable low-speed flight, making it ideal for takeoff or early stages of landing approach."
            },
            {
                degree: 35,
                media: assetUrl("../assets/inboard-flap/inboard-flap-35-degree.mp4"),
                video: true,
                description: "When deflected to 35°, the flap generates maximum lift and drag. This configuration is commonly used during final approach and landing, allowing for slower, more controlled descent with a steep glide path."
            }
        ]
    },
    {
        title: "outboard flap",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/outboard-flap/outboard-flap-0-degree.png"),
                video: false,
                description: "Outboard flaps work in conjunction with inboard flaps to increase lift at lower speeds. At 0°, they are retracted, keeping the wing aerodynamically efficient for high-speed flight."
            },
            {
                degree: 15,
                media: assetUrl("../assets/outboard-flap/outboard-flap-15-degree.mp4"),
                video: true,
                description: "A 15° deflection increases wing camber and lift moderately. This is suitable for approach or controlled descent where some additional drag and lift are beneficial."
            },
            {
                degree: 25,
                media: assetUrl("../assets/outboard-flap/outboard-flap-25-degree.mp4"),
                video: true,
                description: "At 25°, the outboard flap helps generate high lift and drag, slowing the aircraft and allowing for a steeper and safer landing approach."
            }
        ]
    },
    {
        title: "rudder",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/rudder/rudder-0-degree.png"),
                video: false,
                description: "The rudder is mounted on the vertical stabilizer and controls the yaw motion of the aircraft. At 0°, the rudder is centered, keeping the aircraft on a straight flight path with no yaw."
            },
            {
                degree: 15,
                media: assetUrl("../assets/rudder/rudder-15-degree.mp4"),
                video: true,
                description: "At 15°, the rudder deflects to one side, pushing the tail in the opposite direction and causing the nose to yaw. This is useful for coordinating turns and correcting unwanted yaw, especially in crosswind conditions."
            },
            {
                degree: 30,
                media: assetUrl("../assets/rudder/rudder-30-derece.mp4"),
                video: true,
                description: "At 30°, the rudder produces a strong yawing motion, often used during crosswind landings or engine-out scenarios. High deflections like this also generate considerable drag and must be used carefully."
            }
        ]
    },
    {
        title: "slat",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/slats/slats-0-degree.mp4"),
                video: true,
                description: "Slats are leading-edge high-lift devices that enhance wing performance at high angles of attack. At 0°, slats are retracted, maintaining a clean leading edge for efficient cruise flight."
            }
        ]
    },
    {
        title: "spoilers",
        degrees: [
            {
                degree: 0,
                media: assetUrl("../assets/spoiler/spoiler-0-degree.png"),
                video: false,
                description: "Spoilers are panels on the upper surface of the wing that reduce lift and increase drag when deployed. At 0°, they are retracted and flush with the wing, preserving full lift for normal flight."
            },
            {
                degree: 30,
                media: assetUrl("../assets/spoiler/spoiler-30-degree.mp4"),
                video: true,
                description: "At 30°, spoilers begin disrupting airflow over the wing, decreasing lift and increasing drag. This is often used for controlled descent or speed reduction in flight."
            },
            {
                degree: 60,
                media: assetUrl("../assets/spoiler/spoiler-60-degree.mp4"),
                video: true,
                description: "At 60°, the spoilers are fully extended, maximizing drag and lift disruption. This configuration is used after landing to assist braking and reduce lift during rollout."
            }
        ]
    }
];
