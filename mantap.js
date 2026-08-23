/* =====================================================
   EXPERIENCE DATA
===================================================== */

const experiences = {


    /* =================================================
       PROFESSIONAL EXPERIENCE
    ================================================= */

    "bpn-nganjuk": {

        category:
            "PROFESSIONAL EXPERIENCE",

        year:
            "JANUARY 2024",

        title:
            "Internship",

        company:
            "Badan Pertanahan Nasional — Nganjuk Regency",

        image:
            "nganjuk.jpg",

        description:
            "During my internship at the Badan Pertanahan Nasional in Nganjuk Regency, I contributed to land administration activities through spatial data digitization and community outreach. I digitized and drafted more than 200 land parcels using AutoCAD and assisted in the implementation of the 2024 PTSL (Complete Systematic Land Registration) outreach program for the local community.",

        tags: [
            "AutoCAD",
            "Land Digitization",
            "Land Administration",
            "PTSL"
        ]

    },


    "bpn-sidoarjo": {

        category:
            "PROFESSIONAL EXPERIENCE",

        year:
            "AUGUST — SEPTEMBER 2025",

        title:
            "Paid Internship",

        company:
            "Badan Pertanahan Nasional — Sidoarjo Regency",

        image:
            "sidoarjo.png",

        description:
            "During my paid internship at the Badan Pertanahan Nasional in Sidoarjo Regency, I was involved in aerial imagery acquisition and geospatial data processing. I conducted GCP/ICP surveying for aerial imagery acquisition and participated in an aerial imagery acquisition team covering approximately 2,100 hectares. I also processed aerial imagery data, including orthophoto and LiDAR processing.",

        tags: [
            "GCP / ICP Surveying",
            "Aerial Imagery",
            "Orthophoto",
            "LiDAR",
            "Geospatial Data"
        ]

    },


    "aerial-digitization": {

        category:
            "PROFESSIONAL EXPERIENCE",

        year:
            "JULY 2026",

        title:
            "Freelance",

        company:
            "Aerial Imagery Digitization",

        description:
            "Worked on aerial imagery digitization, focusing on agricultural and irrigation features. Digitized 70 rice fields from aerial imagery and mapped irrigation routes and water infrastructure features to support spatial data interpretation and mapping.",

        tags: [
            "Aerial Imagery",
            "Digitization",
            "Agricultural Mapping",
            "Irrigation Mapping",
            "Spatial Data"
        ]

    },


    "bima-geohazard": {

        category:
            "RESEARCH EXPERIENCE",

        year:
            "JULY 2026 — PRESENT",

        title:
            "Research Team Member",

        company:
            "BIMA GeoHazard Research Team",

        description:
            "As a member of the BIMA GeoHazard Research Team, I perform GRACE/GRACE-FO spatial downscaling using machine learning-based XGBoost to enhance the spatial resolution of terrestrial water storage data. I process and analyze TWSA data to monitor temporal and spatial variations in terrestrial water storage and assess potential flood hazards across Sumatra, Java, and Kalimantan. I also support geospatial data processing, hydrological analysis, and geohazard assessment as part of a multidisciplinary research team.",

        tags: [
            "GRACE / GRACE-FO",
            "XGBoost",
            "Machine Learning",
            "TWSA",
            "Geospatial Analysis",
            "Hydrological Analysis",
            "Geohazard Assessment"
        ]

    },


    /* =================================================
       ORGANIZATIONAL EXPERIENCE
    ================================================= */

    "himage-secretary": {

        category:
            "ORGANIZATIONAL EXPERIENCE",

        year:
            "2025",

        title:
            "Secretary",

        company:
            "Entrepreneurship HIMAGE ITS",

        image:
            "secretary.jpg",

        description:
            "Served as Secretary in the Entrepreneurship Division of HIMAGE ITS, contributing to administrative management, documentation, and coordination of organizational activities. Supported the preparation and execution of entrepreneurship programs while maintaining effective communication and documentation within the team.",

        tags: [
            "Administration",
            "Documentation",
            "Coordination",
            "Entrepreneurship"
        ]

    },


    "event-lead": {

        category:
            "ORGANIZATIONAL EXPERIENCE",

        year:
            "2024",

        title:
            "Event Division Lead",

        company:
            "Entrepreneurship HIMAGE ITS",

        image:
            "pkwu.jpg",

        description:
            "Led the Event Division in planning and organizing an entrepreneurship training program. Responsible for developing the event concept, coordinating team members, managing the event preparation process, and ensuring the program was executed effectively.",

        tags: [
            "Event Planning",
            "Leadership",
            "Teamwork",
            "Event Management"
        ]

    },


    "karate": {

        category:
            "ORGANIZATIONAL EXPERIENCE",

        year:
            "2024 — 2025",

        title:
            "Treasurer",

        company:
            "UKM Karate-DO ITS",

        image:
            "karate.jpg",

        description:
            "Served as Treasurer of UKM Karate-DO ITS, managing financial administration, budgeting, and financial reporting for organizational activities. Coordinated with the team to support effective financial management and ensure the smooth execution of organizational programs.",

        tags: [
            "Financial Management",
            "Budgeting",
            "Administration",
            "Coordination"
        ]

    },
    "geosentric": {

    category:
        "ORGANIZATIONAL EXPERIENCE",

    year:
        "2023",

    title:
        "Proceeding Division Staff",

    company:
        "Geosentric 2023 — HIMAGE ITS",

    image:
        "geosen.jpg",

    description:
        "Served as a staff member of the Proceeding Division for Geosentric 2023 organized by HIMAGE ITS. Contributed to the preparation, management, and coordination of proceedings-related materials and supported the overall academic event process.",

    tags: [
        "Proceeding",
        "Documentation",
        "Teamwork",
        "Academic Event"
    ]

},


"geoapparel": {

    category:
        "ORGANIZATIONAL EXPERIENCE",

    year:
        "2024",

    title:
        "Geoapparel Division Staff",

    company:
        "Entrepreneurship Division — HIMAGE ITS",

    image:
        "apparel.jpg",

    description:
        "Served as a staff member of the Geoapparel Division within the Entrepreneurship Division of HIMAGE ITS. Contributed to the development and management of geospatial-themed apparel products while supporting the division's entrepreneurship activities.",

    tags: [
        "Entrepreneurship",
        "Product Development",
        "Teamwork",
        "Geoapparel"
    ]

}

};


/* =====================================================
   OPEN EXPERIENCE
===================================================== */

function openExperience(id) {

    const experience =
        experiences[id];

    if (!experience) return;


    document
        .getElementById("modal-category")
        .textContent =
        experience.category;


    document
        .getElementById("modal-year")
        .textContent =
        experience.year;


    document
        .getElementById("modal-title")
        .textContent =
        experience.title;


    document
        .getElementById("modal-company")
        .textContent =
        experience.company;


    document
        .getElementById("modal-description")
        .textContent =
        experience.description;


    const modalImage =
        document.getElementById("modal-image");

    const modalImageContainer =
        document.querySelector(".modal-image");


    if (experience.image) {

        modalImage.src = experience.image;

        modalImageContainer.style.display = "flex";

    } else {

        modalImage.src = "";

        modalImageContainer.style.display = "none";

    }
    /* TAGS */

    const tagsContainer =
        document.getElementById("modal-tags");

    tagsContainer.innerHTML = "";

    experience.tags.forEach(tag => {

        const tagElement =
            document.createElement("span");

        tagElement.textContent =
            "#" + tag.replace(/\s+/g, "");

        tagsContainer.appendChild(
            tagElement
        );

    });

    /* OPEN */

    document
        .getElementById("experience-modal")
        .classList.add("active");


    document.body.style.overflow =
        "hidden";

}


/* =====================================================
   CLOSE EXPERIENCE
===================================================== */

function closeExperience() {

    document
        .getElementById("experience-modal")
        .classList.remove("active");


    document.body.style.overflow =
        "";

}


/* =====================================================
   CLICK OUTSIDE
===================================================== */

document
    .getElementById("experience-modal")
    .addEventListener("click", function() {
        closeExperience();
    });

/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeExperience();

        }

    }
);

const projects = {

    "population-density": {

        category: "GIS & THEMATIC MAPPING",

        title: "Population Density Mapping",

        image:
            "1.jpg",

        description:
            "Created a thematic map to visualize the spatial distribution of population density across administrative areas in North Minahasa Regency. Population density data were classified into three categories—low, medium, and high—to clearly represent variations in population concentration across the study area. The map was designed with essential cartographic elements, including an inset map, coordinate grid, scale bar, north arrow, legend, and administrative boundaries.",

        methods:
            "Thematic Mapping • Data Classification • Spatial Data Visualization • Administrative Mapping",

        data:
            "Population Density • Administrative Boundaries",

        software:
            "ArcGIS / QGIS"

    },


    "supermarket-accessibility": {

        category: "GIS & SPATIAL ANALYSIS",

        title: "Supermarket Accessibility Analysis",

        image:
            "aksesswa.jpg",

        description:
            "Conducted a GIS-based accessibility analysis to evaluate the spatial distribution and accessibility of supermarkets in North Minahasa Regency. The analysis applied buffer analysis based on road hierarchy, including arterial, collector, and local roads, with distance-based accessibility zones ranging from 0–250 m, 250–500 m, and 500–750 m. The project visualized supermarket locations and their proximity to different road networks to identify areas with varying levels of accessibility.",

        methods:
            "Buffer Analysis • Network Accessibility Analysis • Spatial Analysis • Thematic Mapping",

        data:
            "Road Hierarchy • Distance to Roads • Supermarket Locations",

        software:
            "ArcGIS / QGIS"

    },


    "battery-swap": {

        category: "SPATIAL ANALYSIS",

        title: "Battery Swap Station Site Selection — Surabaya",

        image:
            "bss.jpg",

        description:
            "Developed a spatial suitability map to identify recommended locations for Battery Swap Stations in Surabaya using GIS-based overlay analysis and weighted scoring. The analysis integrated multiple spatial parameters, including land value prediction, accessibility to major roads, and vacant land availability, to evaluate and identify areas with higher suitability for Battery Swap Station development.",

        methods:
            "Spatial Overlay Analysis • Weighted Scoring • Site Suitability Analysis • Spatial Data Analysis",

        data:
            "Land Value Prediction Model • Road Accessibility • Vacant Land Availability",

        software:
            "ArcGIS / QGIS"

    },


    "villa-suitability": {

        category: "GIS & SUITABILITY ANALYSIS",

        title: "Villa Development Suitability Analysis",

        image:
            "vila.png",

        description:
            "Conducted a multi-criteria spatial analysis to identify suitable areas for villa development in Kasembon District, Malang Regency. The analysis integrated rainfall, slope, watershed, and visibility parameters through spatial overlay techniques. Rainfall data were spatially interpolated from tabular observations, while slope was derived from DEM data and watershed characteristics were generated from river and drainage networks. The integrated parameters were classified and weighted to produce a suitability map ranging from unsuitable to highly suitable areas.",

        methods:
            "GIS • Spatial Overlay • Spatial Interpolation • DEM Analysis • Watershed Analysis • Suitability Analysis",

        data:
            "Rainfall • Slope • Watershed • Visibility",

        software:
            "ArcGIS / QGIS"

    },


    "evacuation-route": {

        category: "NETWORK ANALYSIS",

        title: "Evacuation Route Network Analysis",

        image:
            "evakuasi.png",

        description:
            "Developed an evacuation route map for Kawah Rengganis tourism area using GIS-based network analysis. The analysis utilized the existing road network to determine the closest and most accessible evacuation routes from the tourism site to designated evacuation points. The project focused on identifying optimal routes based on network connectivity and travel distance, providing a spatial reference for emergency evacuation planning in the tourism area.",

        methods:
            "Network Analysis • Route Optimization • Shortest Path Analysis • Spatial Network Analysis",

        data:
            "Road Network • Tourism Location • Evacuation Points",

        software:
            "ArcGIS / QGIS"

    },


    "land-cover": {

        category: "REMOTE SENSING",

        title: "Land Cover Classification",

        image:
            "2.jpg",

        description:
            "Performed land cover classification using MODIS satellite imagery to identify and map the spatial distribution of different land cover classes across Nganjuk Regency. The imagery was processed using ENVI and SNAP, followed by supervised classification using the Minimum Distance algorithm. The classification identified several land cover categories, including vegetation, water bodies, bare land, built-up areas, agricultural/built-up land, and clouds, and produced a thematic land cover map for spatial interpretation.",

        methods:
            "Remote Sensing • Supervised Classification • Minimum Distance • Image Processing • Land Cover Mapping",

        data:
            "MODIS Satellite Imagery",

        software:
            "ENVI • SNAP • ArcGIS • QGIS"

    },


    "residential-site-plan": {

        category: "CAD & SPATIAL DESIGN",

        title: "Residential Site Plan Design",

        image:
            "siteplan.png",

        description:
            "Developed a detailed residential site plan showing the spatial arrangement of residential lots, road networks, housing clusters, and supporting facilities. The project involved organizing land parcels into functional blocks and clusters while maintaining connectivity between internal roads and supporting infrastructure. The site plan was prepared with detailed parcel layouts, lot numbering, road alignments, cluster organization, and supporting land-use elements to provide a clear representation of the proposed residential development.",

        methods:
            "CAD Drafting • Site Planning • Land Parcel Layout • Spatial Design • Technical Drawing",

        data:
            "Residential Lots • Road Network • Supporting Facilities",

        software:
            "AutoCAD"

    },


    "grace-downscaling": {

        category: "REMOTE SENSING & MACHINE LEARNING",

        title: "Satellite Imagery Downscaling (GRACE-FO)",

        image:
            "grace.png",

        description:
            "Performed spatial downscaling of GRACE-FO satellite data to improve its spatial resolution from 0.5° to 0.25° using a machine learning-based XGBoost model. The GRACE-FO data in NetCDF (.nc) format were processed and analyzed using Python in Google Colab, incorporating hydroclimatic variables as predictors. The resulting downscaled Terrestrial Water Storage Anomaly (TWSA) data were subsequently applied to assess flood potential across Java Island using the Flood Potential Index (FPI), providing higher-resolution information for spatial analysis of hydrological conditions.",

        methods:
            "Spatial Downscaling • Machine Learning • XGBoost • NetCDF Processing • Hydrological Analysis • Flood Potential Assessment",

        data:
            "GRACE-FO Satellite Data • Hydroclimatic Data",

        software:
            "Google Colab • ArcGIS"

    },


    "orthophoto": {

        category: "UAV PHOTOGRAMMETRY",

        title: "Orthophoto Mapping",

        image:
            "ortho.png",

        description:
            "Processed UAV aerial imagery to generate a high-resolution orthophoto map of Perumahan Permata Ratu, Pekanbaru. The aerial data were acquired using a DJI Phantom 4 Pro V2.0 and processed using photogrammetric techniques to produce a georeferenced orthophoto suitable for detailed spatial mapping and visualization. The resulting orthophoto provides detailed visualization of residential buildings, roads, vegetation, and surrounding land features, with a 3.35 cm/pixel Ground Sampling Distance (GSD) and an estimated accuracy of ±10.6 cm.",

        methods:
            "UAV Photogrammetry • Orthophoto Generation • Aerial Image Processing • Georeferencing • Spatial Mapping",

        data:
            "UAV Aerial Imagery",

        software:
            "Agisoft Metashape • QGIS"

    }

};

function openProject(id) {

    const project = projects[id];

    if (!project) {
        console.error("Project tidak ditemukan:", id);
        return;
    }


    document.getElementById("project-modal-image").src =
        project.image;


    document.getElementById("project-modal-category").textContent =
        project.category;


    document.getElementById("project-modal-title").textContent =
        project.title;


    document.getElementById("project-modal-description").textContent =
        project.description;


    document.getElementById("project-modal-methods").innerHTML =
        `<strong>Methods</strong>${project.methods}`;


    document.getElementById("project-modal-data").innerHTML =
        `<strong>Data / Parameters</strong>${project.data}`;


    document.getElementById("project-modal-software").innerHTML =
        `<strong>Software</strong>${project.software}`;


    document
        .getElementById("project-modal")
        .classList.add("active");
}


function closeProject() {

    document
        .getElementById("project-modal")
        .classList.remove("active");

}

document
    .getElementById("project-modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeProject();
        }

    });

const typingText = document.getElementById("typing-text");

const texts = [
    "Welcome to My Portfolio",
    "Azza's Portfolio"
];

let textIndex = 0;
let charIndex = 0;


// =========================
// TYPE
// =========================

function typeText() {

    const currentText = texts[textIndex];

    if (charIndex < currentText.length) {

        typingText.textContent += currentText.charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 80);

    } else {

        // Tunggu setelah selesai mengetik
        setTimeout(deleteText, 1800);
    }
}


// =========================
// DELETE
// =========================

function deleteText() {

    if (charIndex > 0) {

        typingText.textContent =
            typingText.textContent.slice(0, -1);

        charIndex--;

        setTimeout(deleteText, 45);

    } else {

        // Setelah benar-benar kosong,
        // pindah ke tulisan berikutnya

        textIndex++;

        // Kalau sudah sampai akhir array,
        // kembali ke tulisan pertama
        if (textIndex >= texts.length) {
            textIndex = 0;
        }

        // Jeda sebelum mulai mengetik
        setTimeout(typeText, 500);
    }
}


// =========================
// START LOOP
// =========================

typeText();

/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

    });

});