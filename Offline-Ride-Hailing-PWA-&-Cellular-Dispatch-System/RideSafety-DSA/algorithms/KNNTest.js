const { Point, Boundary, QuadTree } = require("./QuadTree");
const MinHeap = require("./MinHeap");

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return R * c;
}

// Sample GPS locations
const user = {
    lat: 30.3165,
    lon: 78.0322
};

const drivers = [
    { name: "Driver A", lat: 30.3250, lon: 78.0400, rating: 4.5, waitTime: 5 },
    { name: "Driver B", lat: 30.3100, lon: 78.0250, rating: 5.0, waitTime: 2 },
    { name: "Driver C", lat: 30.3300, lon: 78.0500, rating: 3.5, waitTime: 8 },
    { name: "Driver D", lat: 30.3180, lon: 78.0340, rating: 4.8, waitTime: 3 }
];

// Create a QuadTree using GPS coordinates as x/y
const tree = new QuadTree(
    new Boundary(78.04, 30.32, 1, 1),
    4
);

for (const driver of drivers) {
    tree.insert(
        new Point(driver.lon, driver.lat, driver)
    );
}

// Find all drivers and rank by Haversine distance
const candidates = tree.query(
    new Boundary(78.04, 30.32, 1, 1)
);

const minHeap = new MinHeap();

for (const point of candidates) {
    const distance = haversineDistance(
        user.lat,
        user.lon,
        point.y,
        point.x
    );

    minHeap.insert({
        name: point.driver.name,
        distance: distance,
        rating: point.driver.rating,
        waitTime: point.driver.waitTime
    });
}

console.log("3 Best Ranked GPS Drivers:");

for (let i = 0; i < 3; i++) {
    const driver = minHeap.extractMin();

    if (driver !== null) {
        console.log(
            driver.name,
            "| Distance:", driver.distance.toFixed(2), "km",
            "| Rating:", driver.rating,
            "| Wait:", driver.waitTime, "min",
            "| Score:", driver.score.toFixed(2)
        );
    }
}
console.log("\nTesting QuadTree kNearest:");

const nearest = tree.kNearest(
    { x: user.lon, y: user.lat },
    3,
    (lon1, lat1, lon2, lat2) =>
        haversineDistance(lat1, lon1, lat2, lon2)
);

console.log("3 nearest by distance:");

for (const item of nearest) {
    console.log(
        item.point.driver.name,
        "| Distance:", item.distance.toFixed(2), "km"
    );
}
console.log("\n===== GPS kNearest Correctness Test =====");

const gpsTestDrivers = [
    { name: "A", lat: 30.3165, lon: 78.0322 },
    { name: "B", lat: 28.6139, lon: 77.2090 },
    { name: "C", lat: 19.0760, lon: 72.8777 },
    { name: "D", lat: 26.9124, lon: 75.7873 },
    { name: "E", lat: 13.0827, lon: 80.2707 },
    { name: "F", lat: 22.5726, lon: 88.3639 },
    { name: "G", lat: 30.3250, lon: 78.0400 },
    { name: "H", lat: 30.3100, lon: 78.0250 }
];

const gpsTree = new QuadTree(
    new Boundary(78, 25, 15, 15),
    1
);

for (const driver of gpsTestDrivers) {
    gpsTree.insert(
        new Point(driver.lon, driver.lat, driver)
    );
}

const gpsQuery = { x: 78.0322, y: 30.3165 };

const haversine = (lon1, lat1, lon2, lat2) =>
    haversineDistance(lat1, lon1, lat2, lon2);

const treeNearest = gpsTree.kNearest(gpsQuery, 3, haversine);

const expectedNearest = gpsTestDrivers
    .map(driver => ({
        name: driver.name,
        distance: haversine(
            gpsQuery.x, gpsQuery.y,
            driver.lon, driver.lat
        )
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);

console.log(
    "QuadTree nearest:",
    treeNearest.map(item => item.point.driver.name)
);

console.log(
    "Expected nearest:",
    expectedNearest.map(item => item.name)
);

console.log(
    "Results match:",
    JSON.stringify(
        treeNearest.map(item => item.point.driver.name)
    ) === JSON.stringify(expectedNearest.map(item => item.name))
);
console.log("\n===== Multiple GPS Location Tests =====");

const gpsQueries = [
    { name: "Dehradun", x: 78.0322, y: 30.3165 },
    { name: "Delhi", x: 77.2090, y: 28.6139 },
    { name: "Mumbai", x: 72.8777, y: 19.0760 },
    { name: "Chennai", x: 80.2707, y: 13.0827 },
    { name: "Kolkata", x: 88.3639, y: 22.5726 }
];

for (const query of gpsQueries) {
    const actual = gpsTree.kNearest(
        { x: query.x, y: query.y },
        3,
        (lon1, lat1, lon2, lat2) =>
            haversineDistance(lat1, lon1, lat2, lon2)
    );

    const expected = gpsTestDrivers
        .map(driver => ({
            name: driver.name,
            distance: haversineDistance(
                query.y,
                query.x,
                driver.lat,
                driver.lon
            )
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);

    const actualNames = actual.map(
        item => item.point.driver.name
    );
    const expectedNames = expected.map(item => item.name);

    const matches =
        JSON.stringify(actualNames) ===
        JSON.stringify(expectedNames);

    console.log(
        query.name + ":",
        matches ? "PASS" : "FAIL",
        "| Results match:",
        matches
    );
}