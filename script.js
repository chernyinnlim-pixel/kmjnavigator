
const campusCoordinates = {
    "HEP": { top: "22%", left: "44%" },
    "Cafe Admin": { top: "27%", left: "42%" },
    "Tasik & KMJ Logo": { top: "22%", left: "50%" },
    "Dewan Sri Ledang": { top: "22%", left: "55%" },
    "Gelanggang Squash": { top: "34%", left: "56%" },
    "Blok A": { top: "34%", left: "61%" },
    "Cafe D Putera": { top: "42%", left: "61%" },
    "Blok B": { top: "50%", left: "61%" },
    "Masjid": { top: "54%", left: "55%" },
    "Dewan Kuliah": { top: "44%", left: "55%" },
    "Dataran Wawasan": { top: "44%", left: "50%" },
    "Blok Tutor & Lab": { top: "42%", left: "44%" },
    "Padang": { top: "46%", left: "33%" },
    "Blok Perakaunan": { top: "54%", left: "44%" },
    "Pusat Sumber": { top: "63%", left: "50%" },
    "Blok F": { top: "68%", left: "38%" },
    "The Town Cafe": { top: "68%", left: "39%" },
    "Blok E": { top: "70%", left: "44%" },
    "Blok D": { top: "79%", left: "55%" },
    "Cafe D Permaisuri": { top: "74%", left: "58%" },
    "Blok C": { top: "68%", left: "61%" }
};

const campusMap = {
    "HEP": ["Cafe Admin", "Tasik & KMJ Logo", "Blok Tutor & Lab"],
    "Cafe Admin": ["HEP", "Blok Tutor & Lab"],
    "Tasik & KMJ Logo": ["HEP", "Dewan Sri Ledang", "Dataran Wawasan"],
    "Dewan Sri Ledang": ["Tasik & KMJ Logo", "Gelanggang Squash", "Blok A"],
    "Gelanggang Squash": ["Dewan Sri Ledang", "Dewan Kuliah"],
    "Blok A": ["Dewan Sri Ledang", "Cafe D Putera"],
    "Cafe D Putera": ["Blok A", "Blok B"],
    "Blok B": ["Cafe D Putera", "Masjid"],
    "Masjid": ["Blok B", "Dewan Kuliah", "Pusat Sumber", "Blok C"],
    "Dewan Kuliah": ["Gelanggang Squash", "Dataran Wawasan", "Masjid"],
    "Dataran Wawasan": ["Tasik & KMJ Logo", "Dewan Kuliah", "Blok Tutor & Lab", "Pusat Sumber"],
    "Blok Tutor & Lab": ["HEP", "Cafe Admin", "Dataran Wawasan", "Blok Perakaunan", "Padang"],
    "Padang": ["Blok Tutor & Lab"],
    "Blok Perakaunan": ["Blok Tutor & Lab", "Pusat Sumber"],
    "Pusat Sumber": ["Blok Perakaunan", "Dataran Wawasan", "Masjid", "Blok E", "Blok D"],
    "Blok F": ["The Town Cafe"],
    "The Town Cafe": ["Blok F", "Blok E"],
    "Blok E": ["The Town Cafe", "Pusat Sumber"],
    "Blok D": ["Pusat Sumber", "Cafe D Permaisuri"],
    "Cafe D Permaisuri": ["Blok D", "Blok C"],
    "Blok C": ["Cafe D Permaisuri", "Masjid"]
};

function findRoute() {
    let currentRaw = document.getElementById("currentLocation").value.trim();
    let destinationRaw = document.getElementById("destination").value.trim();
    let resultTextDiv = document.getElementById("result-text"); 
    let mapContainer = document.getElementById("map-container"); 
    let mapMarkersDiv = document.getElementById("map-markers");  
    let campusImage = document.getElementById("campus-image");   

    if (!resultTextDiv || !mapContainer || !mapMarkersDiv || !campusImage) {
        console.error("HTML Elements missing.");
        return;
    }

    resultTextDiv.innerHTML = "";
    mapMarkersDiv.innerHTML = ""; 
    mapContainer.style.display = "none"; 

    if (currentRaw.toUpperCase() === destinationRaw.toUpperCase()) {
        resultTextDiv.innerHTML = "📍 <b>Route:</b><br>You are already at the destination!";
        return;
    }

    let current = Object.keys(campusMap).find(k => k.toUpperCase() === currentRaw.toUpperCase()) || currentRaw;
    let destination = Object.keys(campusMap).find(k => k.toUpperCase() === destinationRaw.toUpperCase()) || destinationRaw;

    let queue = [ [current] ];
    let visited = new Set();
    visited.add(current.toUpperCase());
    let foundPath = null;

    while (queue.length > 0) {
        let path = queue.shift();
        let node = path[path.length - 1];

        if (node.toUpperCase() === destination.toUpperCase()) {
            foundPath = path;
            break;
        }

        let neighbors = campusMap[node] || [];
        for (let neighbor of neighbors) {
            if (!visited.has(neighbor.toUpperCase())) {
                visited.add(neighbor.toUpperCase());
                let newPath = [...path, neighbor];
                queue.push(newPath);
            }
        }
    }

    if (foundPath) {
        let routeString = foundPath.join(" → ");
        resultTextDiv.innerHTML = `📍 <b>Route:</b><br>${routeString}`;

        mapContainer.style.display = "block";

        foundPath.forEach((location, index) => {
            const coords = campusCoordinates[location];
            if (coords) {
                const marker = document.createElement("div");
                marker.className = "marker"; 
                marker.style.position = "absolute";
                
                // 📱 手机端动态响应式对齐：
                // 强制点在手机缩放时也居中在物体的中心
                marker.style.top = `calc(${coords.top} - 8px)`;
                marker.style.left = `calc(${coords.left} - 8px)`;
                
                // 缩减了红点的大小（从20px缩到16px），这样在窄长的手机屏幕上看起来不会太臃肿
                marker.style.width = "16px";
                marker.style.height = "16px";
                marker.style.borderRadius = "50%";
                marker.style.border = "1.5px solid white"; 
                
                if (index === 0) {
                    marker.style.backgroundColor = "#27ae60"; 
                    marker.style.boxShadow = "0 0 8px #27ae60";
                } else if (index === foundPath.length - 1) {
                    marker.style.backgroundColor = "#e74c3c"; 
                    marker.style.boxShadow = "0 0 12px #e74c3c";
                    marker.style.transform = "scale(1.2)"; 
                } else {
                    marker.style.backgroundColor = "#f39c12"; 
                    marker.style.boxShadow = "0 0 6px #f39c12";
                }

                marker.title = `${index + 1}. ${location}`;
                mapMarkersDiv.appendChild(marker);
            }
        });

    } else {
        resultTextDiv.innerHTML = "❌ <b>Destination not found</b>.";
    }
}