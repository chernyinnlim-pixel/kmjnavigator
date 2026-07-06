const campusCoordinates = {

    "Tasik & KMJ Logo": { top: "10%", left: "52%" },

    "HEP": { top: "22%", left: "42%" },

    "Dewan Sri Ledang": { top: "21%", left: "60%" },

    "Blok Tutor & Lab": { top: "39%", left: "43%" },

    "Dewan Kuliah": { top: "39%", left: "60%" },

    "Dataran Wawasan": { top: "52%", left: "56%" },

    "Pusat Sumber": { top: "58%", left: "49%" },

    "Blok A": { top: "33%", left: "73%" },

    "Blok B": { top: "50%", left: "73%" },

    "Cafe D Putera": { top: "62%", left: "70%" },

    "Blok C": { top: "72%", left: "65%" },

    "Cafe D Permaisuri": { top: "76%", left: "58%" },

    "Blok D": { top: "76%", left: "52%" },

    "Blok E": { top: "76%", left: "42%" },

    "Blok F": { top: "72%", left: "33%" },

    "The Town Cafe": { top: "71%", left: "38%" },

    "Padang": { top: "52%", left: "23%" },

    "Blok Perakaunan": { top: "38%", left: "32%" },

    "Cafe Admin": { top: "58%", left: "44%" },

    "Masjid": { top: "61%", left: "74%" },

    "Gelanggang Squash": { top: "45%", left: "80%" }

};

/* 更真实的道路连接 */
const campusMap = {

    /* Top Loop */
    "Tasik & KMJ Logo": [
        "HEP",
        "Dewan Sri Ledang"
    ],

    "HEP": [
        "Tasik & KMJ Logo",
        "Padang",
        "Blok Tutor & Lab"
    ],

    "Dewan Sri Ledang": [
        "Tasik & KMJ Logo",
        "Blok A",
        "Dewan Kuliah"
    ],

    /* Right Outer Road */
    "Blok A": [
        "Dewan Sri Ledang",
        "Blok B"
    ],

    "Blok B": [
        "Blok A",
        "Masjid"
    ],

    "Masjid": [
        "Blok B",
        "Blok C"
    ],

    "Blok C": [
        "Masjid",
        "Cafe D Permaisuri"
    ],

    "Cafe D Permaisuri": [
        "Blok C",
        "Blok D"
    ],

    "Blok D": [
        "Cafe D Permaisuri",
        "Blok E"
    ],

    "Blok E": [
        "Blok D",
        "The Town Cafe",
        "Pusat Sumber"
    ],

    "The Town Cafe": [
        "Blok E",
        "Blok F"
    ],

    "Blok F": [
        "The Town Cafe",
        "Padang"
    ],

    /* Left Outer Road */
    "Padang": [
        "Blok F",
        "HEP",
        "Blok Tutor & Lab"
    ],

    /* Inner Road */
    "Blok Tutor & Lab": [
        "HEP",
        "Padang",
        "Dewan Kuliah",
        "Pusat Sumber"
    ],

    "Dewan Kuliah": [
        "Blok Tutor & Lab",
        "Dewan Sri Ledang",
        "Pusat Sumber"
    ],

    "Pusat Sumber": [
        "Blok Tutor & Lab",
        "Dewan Kuliah",
        "Blok E",
        "Cafe Admin"
    ],

    "Cafe Admin": [
        "Pusat Sumber"
    ],

    "Blok Perakaunan": [
        "Padang"
    ],

    "Gelanggang Squash": [
        "Blok A"
    ]

};
  

function findRoute() {

    let current =
        document.getElementById("currentLocation").value;

    let destination =
        document.getElementById("destination").value;

    let resultTextDiv =
        document.getElementById("result-text");

    let mapContainer =
        document.getElementById("map-container");

    let mapMarkersDiv =
        document.getElementById("map-markers");

    resultTextDiv.innerHTML = "";
    mapMarkersDiv.innerHTML = "";

    if (current === destination) {

        resultTextDiv.innerHTML =
            "📍 You are already at the destination.";

        return;
    }

    /* BFS */
    let queue = [[current]];
    let visited = new Set();

    visited.add(current);

    let foundPath = null;

    while (queue.length > 0) {

        let path = queue.shift();

        let node = path[path.length - 1];

        if (node === destination) {

            foundPath = path;
            break;
        }

        for (let neighbor of campusMap[node] || []) {

            if (!visited.has(neighbor)) {

                visited.add(neighbor);

                queue.push([
                    ...path,
                    neighbor
                ]);
            }
        }
    }

    if (foundPath) {

        resultTextDiv.innerHTML =
            `📍 <b>Route:</b><br>${foundPath.join(" → ")}`;

        mapContainer.style.display = "block";

        foundPath.forEach((location, index) => {

            let coords =
                campusCoordinates[location];

            if (!coords) return;

            const marker =
                document.createElement("div");

            marker.style.position = "absolute";

            marker.style.top = coords.top;
            marker.style.left = coords.left;

            marker.style.transform =
                "translate(-50%, -50%)";

            marker.style.width = "20px";
            marker.style.height = "20px";

            marker.style.borderRadius = "50%";

            marker.style.border =
                "3px solid white";

            marker.style.zIndex = "10";

            /* 起点 */
            if (index === 0) {

                marker.style.background =
                    "#52b788";

                marker.style.boxShadow =
                    "0 0 10px #52b788";
            }

            /* 终点 */
            else if (
                index === foundPath.length - 1
            ) {

                marker.style.background =
                    "#e63946";

                marker.style.boxShadow =
                    "0 0 12px #e63946";

                marker.style.width = "24px";
                marker.style.height = "24px";
            }

            /* 中途点 */
            else {

                marker.style.background =
                    "#d4a373";

                marker.style.boxShadow =
                    "0 0 8px #d4a373";
            }

            mapMarkersDiv.appendChild(marker);

        });

    } else {

        resultTextDiv.innerHTML =
            "❌ Route not found.";
    }

}