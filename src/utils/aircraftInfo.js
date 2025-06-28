export const mainInfo = {
    title: "Boeing 737-800",
    subtitle: "Aircraft Information",
    description: "The Boeing 737-800 is a narrow-body, twin-engine jet airliner developed by Boeing Commercial Airplanes. It is one of the most popular commercial aircraft in the world, widely used for short to medium-haul flights. Known for its reliability, fuel efficiency, and strong safety record, the 737-800 forms the backbone of many airline fleets."
};

export const generalOverviewCards ={
    title: "General Overview",
    cards: [
        { title: "Manufacturer", content: "Boeing Commercial Airplanes" },
        { title: "First Flight", content: "July 31, 1997" },
        { title: "Maximum Seating", content: "189 passengers" },
        { title: "Cruise Speed", content: "Mach 0.785 (~839 km/h or 521 mph)" },
        { title: "Range", content: "Approximately 5,500 km (3,400 miles)" },
        { title: "Dimensions", content: "Wingspan: 35.8m | Length: 39.5m" }
    ]
}

export const aircraftStructureCards = {
    title: "Aircraft Structure",
    cards: [
    { title: "Fuselage", content: "Cylindrical body that houses passengers, cargo, and systems." },
    { title: "Wings", content: "Generate lift and house fuel tanks and engines." },
    { title: "Empennage (tail)", content: "Provides stability and includes the horizontal stabilizer, vertical stabilizer, rudder, and elevator." },
    { title: "Landing Gear", content: "Retractable wheels used for takeoff, landing, and taxiing." },
    { title: "Engine Pylons", content: "Structural mounts that attach engines to the wings and transfer engine loads to the airframe." },
    { title: "Cockpit", content: "Forward section of the fuselage containing flight controls, instruments, and pilot stations." }
    ]
}

export const performanceData = {
    title: "Performance Metrics",
    items: [
        { parameter: "Max Takeoff Weight", value: "79,000 kg (174,200 lbs)" },
        { parameter: "Service Ceiling", value: "12,500 m (41,000 ft)" },
        { parameter: "Takeoff Distance", value: "~2,600 m (8,500 ft)" },
        { parameter: "Landing Distance", value: "~1,500 m (4,920 ft)" },
        { parameter: "Typical Fuel Capacity", value: "26,020 liters (6,870 US gal)" }
    ]
}

export const controlSurfaces = {
    title: "Control Surfaces",
    description: "The Boeing 737-800 is equipped with six primary control surfaces that are vital for maneuvering the aircraft safely throughout the different phases of flight.",
    isLink: true,
    cards: [
    { title: "Ailerons", content: "Control roll (banking left/right)", link: "aileron" },
    { title: "Elevator", content: "Controls pitch (nose up/down)", link: "elevator" },
    { title: "Rudder", content: "Controls yaw (nose left/right)", link: "rudder" },
    { title: "Spoilers", content: "Reduce lift and assist braking", link: "spoiler" },
    { title: "Flaps", content: "Increase lift during takeoff and landing", link: "inboard-flap" },
    { title: "Slats", content: "Extend the wing's leading edge for extra lift at low speeds", link: "slat" }
    ]
}

export const additionalInfo = {
    title: "Additional Information",
    cards: [
        {
            title: "Materials and Design",
            content: "The fuselage is primarily made from aluminum alloys, combining lightweight properties with high strength. Critical structural components such as the wings, spars, and engine pylons are built to withstand high aerodynamic and gravitational loads. Advanced composites are used in specific areas to reduce weight and improve performance."
        },
        {
            title: "Flight Control Systems",
            content: "The 737-800 uses conventional mechanical control systems with hydraulic assistance. Unlike newer \"fly-by-wire\" systems, it relies on physical linkages and cables for most primary controls. This makes it mechanically simple, reliable, and easier to maintain in remote or low-resource environments."
        },
        {
            title: "Powerplant",
            content: "The aircraft is powered by two CFM56-7B high-bypass turbofan engines, developed by CFM International. These engines are known for their reliability, quiet operation, and excellent fuel economy. Each engine provides around 27,000 pounds of thrust, supporting both takeoff performance and cruise efficiency."
        },
        {
            title: "Common Uses",
            content: "The 737-800 is commonly used for domestic airline service, short-haul international routes, charter and corporate use, and cargo conversions (BCF – Boeing Converted Freighter). Many airlines, including Ryanair, Turkish Airlines, and Southwest, rely heavily on the 737-800 for their daily operations."
        }
    ]
}

