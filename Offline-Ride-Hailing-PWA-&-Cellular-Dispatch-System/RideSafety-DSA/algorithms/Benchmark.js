const { Point, Boundary, QuadTree } = require("./QuadTree");
const { performance } = require("perf_hooks");

const sizes = [1000, 5000, 10000];
const runs = 100;

function linearSearch(drivers, searchArea) {
    return drivers.filter(driver => searchArea.contains(driver));
}

function getSortedIds(results) {
    return results
        .map(point => point.driver)
        .sort();
}

function averageSearchTime(searchFunction) {
    // Warm-up
    for (let i = 0; i < 10; i++) {
        searchFunction();
    }

    const start = performance.now();

    for (let i = 0; i < runs; i++) {
        searchFunction();
    }

    return (performance.now() - start) / runs;
}

for (const size of sizes) {
    console.log("\n------------------------------");
    console.log("Total drivers:", size);
    console.log("------------------------------");

    // Generate sample drivers
    const drivers = [];

    for (let i = 0; i < size; i++) {
        drivers.push(
            new Point(
                Math.random() * 1000,
                Math.random() * 1000,
                "Driver " + i
            )
        );
    }

    const rootBoundary = new Boundary(500, 500, 500, 500);
    const searchArea = new Boundary(500, 500, 100, 100);

    // Build the QuadTree separately
    const tree = new QuadTree(rootBoundary, 4);

    const buildStart = performance.now();

    for (const driver of drivers) {
        tree.insert(driver);
    }

    const buildTime = performance.now() - buildStart;

    // Check correctness before timing
    const linearResults = linearSearch(drivers, searchArea);
    const quadResults = tree.query(searchArea);

    const sameResults =
        JSON.stringify(getSortedIds(linearResults)) ===
        JSON.stringify(getSortedIds(quadResults));

    console.log("Linear results:", linearResults.length);
    console.log("QuadTree results:", quadResults.length);
    console.log("Results match:", sameResults);
    console.log("QuadTree build time:", buildTime.toFixed(3), "ms");

    // Compare average search time
    const linearTime = averageSearchTime(
        () => linearSearch(drivers, searchArea)
    );

    const quadTime = averageSearchTime(
        () => tree.query(searchArea)
    );

    console.log(
        "Average Linear Search:",
        linearTime.toFixed(4),
        "ms"
    );

    console.log(
        "Average QuadTree Search:",
        quadTime.toFixed(4),
        "ms"
    );
}
// -------- Nearest Driver Benchmark --------

const { haversineDistance } = require("./Haversine");

function linearKNearest(points, queryPoint, k) {
    return points
        .map(point => ({
            point,
            distance: haversineDistance(
                queryPoint.y,
                queryPoint.x,
                point.y,
                point.x
            )
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, k);
}

console.log("\n===== Nearest Driver Benchmark =====");

const gpsDrivers = [];
const gpsSize = 5000;

// Sample GPS coordinates within India
for (let i = 0; i < gpsSize; i++) {
    const lat = 8 + Math.random() * 29;
    const lon = 68 + Math.random() * 29;

    gpsDrivers.push(new Point(lon, lat, "Driver " + i));
}

const gpsTree = new QuadTree(
    new Boundary(82.5, 22.5, 14.5, 14.5),
    4
);

for (const driver of gpsDrivers) {
    gpsTree.insert(driver);
}

const queryPoint = { x: 78.0322, y: 30.3165 };
const k = 5;

const nearestRuns = 30;
let linearTotal = 0;
let quadTotal = 0;

let linearNearest;
let quadNearest;

// Warm-up runs
for (let i = 0; i < 5; i++) {
    linearKNearest(gpsDrivers, queryPoint, k);

    gpsTree.kNearest(
        queryPoint,
        k,
        (lon1, lat1, lon2, lat2) =>
            haversineDistance(lat1, lon1, lat2, lon2)
    );
}

// Average timing
for (let i = 0; i < nearestRuns; i++) {
    let start = performance.now();

    linearNearest = linearKNearest(gpsDrivers, queryPoint, k);

    linearTotal += performance.now() - start;

    start = performance.now();

    quadNearest = gpsTree.kNearest(
        queryPoint,
        k,
        (lon1, lat1, lon2, lat2) =>
            haversineDistance(lat1, lon1, lat2, lon2)
    );

    quadTotal += performance.now() - start;
}

const linearNearestTime = linearTotal / nearestRuns;
const quadNearestTime = quadTotal / nearestRuns;

const linearIds = linearNearest.map(item => item.point.driver);
const quadIds = quadNearest.map(item => item.point.driver);

console.log("Drivers:", gpsSize);
console.log("Nearest drivers requested:", k);
console.log(
    "Results match:",
    JSON.stringify(linearIds) === JSON.stringify(quadIds)
);
console.log("Linear nearest time:", linearNearestTime.toFixed(4), "ms");
console.log("QuadTree nearest time:", quadNearestTime.toFixed(4), "ms");
