// Import all assets directly for proper Vite bundling
import aileron0 from '../assets/aileron/aileron-0-degree.png';
import aileron10 from '../assets/aileron/aileron-10-degree.mp4';
import aileron25 from '../assets/aileron/aileron-25-degree.mp4';
import elevator0 from '../assets/elevator/elevator-0-degree.png';
import elevator15 from '../assets/elevator/elevator-15-degree.mp4';
import elevator25 from '../assets/elevator/elevator-25-degree.mp4';
import inboardFlap0 from '../assets/inboard-flap/inboard-flap-0-degree.png';
import inboardFlap20 from '../assets/inboard-flap/inboard-flap-20-degree.mp4';
import inboardFlap35 from '../assets/inboard-flap/inboard-flap-35-degree.mp4';
import outboardFlap0 from '../assets/outboard-flap/outboard-flap-0-degree.png';
import outboardFlap15 from '../assets/outboard-flap/outboard-flap-15-degree.mp4';
import outboardFlap25 from '../assets/outboard-flap/outboard-flap-25-degree.mp4';
import rudder0 from '../assets/rudder/rudder-0-degree.png';
import rudder15 from '../assets/rudder/rudder-15-degree.mp4';
import rudder30 from '../assets/rudder/rudder-30-derece.mp4';
import slats0 from '../assets/slats/slats-0-degree.mp4';
import spoiler0 from '../assets/spoiler/spoiler-0-degree.png';
import spoiler30 from '../assets/spoiler/spoiler-30-degree.mp4';
import spoiler60 from '../assets/spoiler/spoiler-60-degree.mp4';

export const controlSurfaces = {
    title: "Aircraft Control Surfaces",
    description: "Explore the essential control surfaces that enable precise aircraft maneuvering and flight control.",
    cards: [
        {
            title: "aileron",
            link: "aileron",
            generalInfo: {
                media: aileron0,
                description: "The ailerons on the Boeing 737-800 are located near the wingtips on the trailing edge of each wing. At a neutral position (0° deflection), both ailerons remain aligned with the wing’s surface, producing no additional lift or roll moment. In this state, the aircraft continues straight and level flight, with symmetrical lift on both wings and no induced roll. This position is most commonly used during cruising when no turning or banking is needed."

            },
            degrees: [
                {
                    degree: 10,
                    media: aileron10,
                    description: "At 10° deflection, one aileron is raised while the other is lowered, creating an asymmetry in lift across the wings. This causes the aircraft to roll gently toward the side with the lowered aileron. This level of deflection is typically used for gradual, controlled turns—ideal for small heading corrections, coordinated banking in stable weather conditions, or during approach alignment. The roll rate induced is moderate and allows smooth maneuvering without inducing passenger discomfort."
                },
                {
                    degree: 25,
                    media: aileron25,
                    description: "At 25° deflection, the ailerons induce a significant roll moment. The differential lift generated between the two wings becomes large, leading to a faster roll rate and steeper bank angle. This setting is used in situations requiring rapid maneuvering, such as evasive actions or tight turns during approach. At higher deflections like this, aerodynamic forces also increase drag asymmetrically, which the rudder may need to compensate for to maintain coordinated flight."
                }
            ]
        },
        {
            title: "elevator",
            link: "elevator",
            generalInfo: {
                media: elevator0,
                description: "The elevator on a Boeing 737-800 is mounted on the horizontal stabilizer at the aircraft's tail. At 0° deflection, it lies in line with the stabilizer, providing no change to the aircraft’s natural pitch attitude. This neutral position is generally used during cruise when no ascent or descent is intended. It maintains longitudinal stability and ensures balanced aerodynamic forces acting along the fuselage centerline."
            },
            degrees: [
                {
                    degree: 15,
                    media: elevator15,
                    description: "With a 15° elevator deflection (usually downward), the aerodynamic pressure on the tail increases, pushing it down and consequently lifting the nose of the aircraft. This results in a nose-up pitch, used commonly during initial climb after takeoff or to gently ascend while cruising. It enables smooth altitude gain without a steep angle, maintaining passenger comfort and fuel efficiency. Conversely, if deflected upward, the aircraft would descend gently."
                },
                {
                    degree: 25,
                    media: elevator25,
                    description: "At 25°, the elevator causes a strong pitch moment. A downward deflection generates high tail-down force, lifting the nose significantly—used in takeoff rotation or go-around maneuvers. This large deflection results in a steeper angle of attack and increases lift rapidly but also adds drag. It must be managed carefully, especially at lower speeds or when near stall limits. In a nose-down configuration, it’s used for steep descents or emergency dives."
                }
            ]
        },
        {
            title: "inboard flap",
            link: "inboard-flap",
            generalInfo: {
                media: inboardFlap0,
                description: "The inboard flaps of the 737-800 are located on the inner section of the trailing edge of the wings. When set at 0°, the flaps are fully retracted and blend into the wing’s shape. This clean configuration minimizes drag and maintains optimal aerodynamic efficiency during cruise. No additional lift is generated from flap deflection at this point, and the aircraft relies solely on the wing’s original airfoil design for lift."
            },
            degrees: [
                {
                    degree: 20,
                    media: inboardFlap20,
                    description: "At 20° deflection, inboard flaps increase the wing’s camber, leading to a substantial rise in lift generation. This is highly beneficial during approach and descent phases where a slower airspeed is desired without stalling. However, the increased lift also comes with a corresponding rise in drag, helping to slow down the aircraft. This setting allows a more stable and controlled descent path, improving runway alignment and landing precision."
                },
                {
                    degree: 35,
                    media: inboardFlap35,
                    description: "At 35°, the inboard flaps are nearly fully extended, maximizing both lift and drag. This configuration is critical during landing, as it enables the aircraft to fly at slower speeds without stalling. The higher drag ensures a shorter stopping distance once on the runway, while the increased lift provides the necessary control at lower approach speeds. This setting dramatically alters the airflow over the wing and must be used with careful throttle and pitch control."
                }
            ]
        },
        {
            title: "outboard flap",
            link: "outboard-flap",
            generalInfo: {
                media: outboardFlap0,
                description: "Outboard flaps are positioned at the outer section of the wing's trailing edge, beyond the inboard flaps. On the Boeing 737-800, when these flaps are at 0° (fully retracted), the wing retains its original aerodynamic shape, optimized for cruise performance with minimal drag. In this configuration, the aircraft benefits from maximum efficiency and range."
            },
            degrees: [
                {
                    degree: 15,
                    media: outboardFlap15,
                    description: "At 15° deflection, the outboard flaps increase the wing's camber and effective surface area. This enhances lift generation, allowing the aircraft to maintain flight at lower speeds. This configuration is typically used during approach and descent, improving control and stability while reducing the risk of stall."
                },
                {
                    degree: 25,
                    media: outboardFlap25,
                    description: "At 25°, the outboard flaps are in a high-lift position, maximizing lift and increasing drag. This setting is essential during final approach and landing. It provides the necessary lift at slow speeds and adds drag to decelerate safely, especially during short-field landings or in poor weather conditions."
                }
            ]
        },
        {
            title: "rudder",
            link: "rudder",
            generalInfo: {
                media: rudder0,
                description: "The rudder is a vertical control surface located on the tail's vertical stabilizer. On the Boeing 737-800, the rudder controls yaw motion—left or right nose movement. At 0°, the rudder is centered, and the aircraft flies straight, with no yaw-induced heading change. This position is used during level flight when coordinated turn input is not needed."
            },
            degrees: [
                {
                    degree: 15,
                    media: rudder15,
                    description: "At 15° right or left deflection, the rudder generates a yawing moment, redirecting the aircraft's nose to the corresponding direction. This is used for coordinated turns, engine-out compensation, or crosswind corrections during takeoff and landing. A moderate yaw rate is achieved, keeping passenger comfort intact while maintaining directional control."
                },
                {
                    degree: 30,
                    media: rudder30,
                    description: "At 30°, the rudder causes a strong yawing force. This deflection is typically reserved for critical scenarios such as severe crosswind landings or asymmetric thrust due to engine failure. At this angle, aerodynamic stress is considerable, and usage must be brief to avoid overstressing the tail structure. The aircraft's heading changes rapidly and may require input from other controls for coordination."
                }
            ]
        },
        {
            title: "slat",
            link: "slat",
            generalInfo: {
                media: slats0,
                description: "Slats are located on the leading edge of the wing and extend forward during low-speed operations. In the 0° (retracted) position, slats are flush with the wing surface, forming a smooth leading edge optimized for high-speed flight. In this configuration, lift is not augmented, but drag remains minimal—ideal for cruising conditions."
            },
        },
        {
            title: "spoilers",
            link: "spoiler",
            generalInfo: {
                media: spoiler0,
                description: "Spoilers are flat panels located on the top of the wings and are used to reduce lift and increase drag. In the 0° position, they are fully retracted and flush with the wing surface. In this state, they do not interfere with airflow, preserving lift and aerodynamic efficiency. This configuration is used throughout most of the flight, especially during climb and cruise."
            },
            degrees: [
                {
                    degree: 30,
                    media: spoiler30,
                    description: "At 30°, spoilers partially deploy, disrupting the smooth airflow over the wing. This reduces lift and creates moderate drag, often used to assist with descent or minor speed adjustments. Pilots may use this during approach to control altitude without altering throttle settings significantly."
                },
                {
                    degree: 60,
                    media: spoiler60,
                    description: "At 60°, spoilers are fully deployed, destroying a significant amount of lift and creating high drag. This setting is primarily used immediately after touchdown to help decelerate the aircraft quickly. They also transfer more weight to the wheels, enhancing braking efficiency. In-flight use of this setting is rare and generally avoided due to its destabilizing effect."
                }
            ]
        }
    ]
}
