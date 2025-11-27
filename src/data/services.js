const services = [
    {
        id: "enabling-works",
        name: "Enabling Works",
        shortDescription: "Comprehensive site preparation and earthworks to get projects off the ground.",
        bullets: [
            "Site preparation (fence, hoarding, signboards, portacabins, vegetation removal, leveling)",
            "Excavation and earthworks",
            "Temporary access roads",
            "Utility diversions"
        ],
        divisionSlugs: ["foundations", "infrastructure"]
    },
    {
        id: "shoring",
        name: "Shoring",
        shortDescription: "Advanced retention systems to support excavations and protect adjacent structures.",
        bullets: [
            "Sheet piling (steel/concrete retaining walls)",
            "Soldier piles & lagging",
            "Secant pile walls",
            "Contiguous pile walls",
            "Micro shoring piles"
        ],
        divisionSlugs: ["foundations"]
    },
    {
        id: "piling",
        name: "Piling",
        shortDescription: "Deep foundation solutions for heavy loads and challenging soil conditions.",
        bullets: [
            "Driven piles",
            "Bored piles (up to ~72m deep, max ~3m diameter)",
            "Micro piles",
            "Semi-displacement piles (CFA/CCFA)"
        ],
        divisionSlugs: ["foundations"]
    },
    {
        id: "soil-improvement",
        name: "Soil Improvement",
        shortDescription: "Economical ground modification techniques to enhance bearing capacity and control settlement.",
        bullets: [
            "Vibro replacement",
            "Vibro compaction",
            "Rigid inclusions",
            "Rapid Impact Compaction (RIC)",
            "Dynamic compaction"
        ],
        divisionSlugs: ["ground-improvement"]
    },
    {
        id: "infrastructure-ndrc",
        name: "Infrastructure & NDRC",
        shortDescription: "Essential utility networks and trenchless crossings for urban development.",
        bullets: [
            "Wet utilities (DEWA water distribution & transmission lines)",
            "Sewerage networks, stormwater networks",
            "Chambers and manholes",
            "GRP/GRE lamination",
            "Open-cut sleeve works",
            "NDRC via pipe jacking"
        ],
        divisionSlugs: ["infrastructure"]
    },
    {
        id: "marine-works",
        name: "Marine Construction",
        shortDescription: "Specialized coastal and offshore engineering solutions.",
        bullets: [
            "Quay wall construction",
            "Marina construction",
            "Dredging (capital and maintenance)",
            "Breakwaters and coastal protection",
            "Coastal works (revetments, groynes, outlets)",
            "Coastal surveys and monitoring",
            "Ports repair and services"
        ],
        divisionSlugs: ["marine"]
    },
    {
        id: "soil-nailing-anchoring",
        name: "Soil Nailing & Anchoring",
        shortDescription: "Stabilization techniques for slopes and retaining structures.",
        bullets: [
            "Soil nailing",
            "Ground anchors",
            "Rock bolting",
            "Tiebacks for retaining structures"
        ],
        divisionSlugs: ["specialized-engineering"]
    },
    {
        id: "slope-stability",
        name: "Slope Stability",
        shortDescription: "Solutions to prevent soil movement and ensure safety on inclined terrain.",
        bullets: [
            "Retaining structures (gravity walls, cantilever walls, gabions)",
            "Terracing",
            "Vegetation & erosion control",
            "Drainage systems"
        ],
        divisionSlugs: ["specialized-engineering"]
    },
    {
        id: "geotechnical-services",
        name: "Geotechnical Services",
        shortDescription: "Expert design and consulting using advanced analysis software.",
        bullets: [
            "Foundation design and geotechnical consulting",
            "Advanced analysis (Plaxis 2D/3D, Wallap, ReWard, GeoStudio, etc.)"
        ],
        divisionSlugs: ["specialized-engineering"]
    }
];

export default services;
