const projects = [
    // Major Projects
    {
        id: "binghatti-mercedes",
        name: "Binghatti Mercedes Benz",
        location: "Business Bay, Dubai, UAE",
        client: "Binghatti Properties Investment Limited",
        consultant: "Silver Stone Engineering Consultants",
        role: "Main contractor",
        scopeSummary: "Piling | Shoring",
        description: "A landmark residential and commercial tower in Business Bay, featuring a unique design inspired by Mercedes-Benz. Alrabat SE executed the deep foundation works, including large-diameter bored piles and extensive shoring systems to support the multi-level basement.",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations"],
        isMajor: true
    },
    {
        id: "binghatti-bugatti",
        name: "Binghatti Bugatti Tower",
        location: "Business Bay, Dubai, UAE",
        client: "Binghatti Properties Investment Limited",
        consultant: "Silver Stone Engineering Consultants",
        role: "Sub-contractor",
        scopeSummary: "Piling | Anchoring",
        description: "The world's first Bugatti Residences, a masterpiece of architectural engineering. Our team delivered specialized piling and anchoring solutions to ensure the structural integrity of this hyper-luxury development.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations", "specialized-engineering"],
        isMajor: true
    },
    {
        id: "damac-harbour-lights",
        name: "Damac Harbour Lights",
        location: "Dubai Maritime City, Dubai, UAE",
        client: "DAMAC JWF Investment LLC",
        consultant: "LACASA",
        scopeSummary: "Piling",
        description: "A premium waterfront development in Dubai Maritime City. We successfully completed the piling works, navigating the challenging coastal soil conditions to provide a solid foundation for this high-rise luxury tower.",
        image: "https://images.unsplash.com/photo-1590644365607-1c5a38d07d36?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations"],
        isMajor: true
    },
    {
        id: "emaar-seapoint",
        name: "Emaar Seapoint",
        location: "Dubai (waterfront development)",
        client: "EMAAR",
        consultant: "Mirage Leisure and Development",
        scopeSummary: "Piling | Shoring | Enabling Works | Soil Improvement",
        description: "A comprehensive enabling works package for Emaar's Seapoint. This project showcased our multi-disciplinary capabilities, combining piling, shoring, and ground improvement techniques to prepare the site for construction.",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations", "ground-improvement"],
        isMajor: true
    },
    {
        id: "sabah-rotana",
        name: "Sabah Rotana Hotel",
        location: "UAE",
        client: "Private",
        consultant: "N/A",
        scopeSummary: "Piling | Shoring | Enabling",
        description: "A prestigious hospitality project requiring precise foundation engineering. We delivered a complete package of piling, shoring, and enabling works, ensuring the project stayed on schedule and within budget.",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations"],
        isMajor: true
    },
    {
        id: "sharjah-lake-mosque",
        name: "Sharjah Lake Mosque",
        location: "Al Khan, Sharjah",
        client: "Sharjah Government – Department Of Islamic Affairs",
        consultant: "N/A",
        scopeSummary: "Soil Improvement",
        description: "A community-focused project for the Sharjah Government. We utilized advanced soil improvement techniques to stabilize the ground for the construction of this beautiful mosque in Al Khan.",
        image: "https://images.unsplash.com/photo-1565610222536-ef125c59da2c?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["ground-improvement"],
        isMajor: true
    },
    // Recent Projects
    {
        id: "recent-1",
        name: "Residential Tower A",
        location: "JVC, Dubai",
        client: "Private Developer",
        scopeSummary: "Piling & Shoring",
        description: "Foundation works for a mid-rise residential tower in Jumeirah Village Circle.",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations"],
        isMajor: false
    },
    {
        id: "recent-2",
        name: "Coastal Villa Complex",
        location: "Abu Dhabi",
        client: "Private",
        scopeSummary: "Marine Works & Quay Wall",
        description: "Construction of a private quay wall and marine infrastructure for a luxury villa complex.",
        image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["marine"],
        isMajor: false
    },
    {
        id: "recent-3",
        name: "Industrial Warehouse",
        location: "Dubai Industrial City",
        client: "Logistics Co",
        scopeSummary: "Ground Improvement",
        description: "Soil stabilization and ground improvement for a large-scale industrial warehouse facility.",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["ground-improvement"],
        isMajor: false
    },
    {
        id: "recent-4",
        name: "Utility Network Expansion",
        location: "Sharjah",
        client: "SEWA",
        scopeSummary: "Infrastructure & NDRC",
        description: "Expansion of the utility network using trenchless technology (NDRC) to minimize disruption.",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop",
        divisionSlugs: ["infrastructure"],
        isMajor: false
    },
    {
        id: "recent-5",
        name: "Commercial Plaza",
        location: "Deira, Dubai",
        client: "Investment Group",
        scopeSummary: "Enabling Works",
        description: "Complete site preparation and enabling works for a new commercial plaza in Deira.",
        image: "https://images.unsplash.com/photo-1590986201375-f5268484e578?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["foundations"],
        isMajor: false
    },
    {
        id: "recent-6",
        name: "Bridge Support",
        location: "Ras Al Khaimah",
        client: "Ministry of Infrastructure",
        scopeSummary: "Specialized Engineering",
        description: "Specialized structural support and engineering for a key infrastructure bridge project.",
        image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=2070&auto=format&fit=crop",
        divisionSlugs: ["specialized-engineering"],
        isMajor: false
    }
];

export default projects;
