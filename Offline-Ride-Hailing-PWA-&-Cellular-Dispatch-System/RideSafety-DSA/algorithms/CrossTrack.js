function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
}

function bearing(lat1, lon1, lat2, lon2) {
    const phi1 = degreesToRadians(lat1);
    const phi2 = degreesToRadians(lat2);
    const deltaLon = degreesToRadians(lon2 - lon1);

    const y = Math.sin(deltaLon) * Math.cos(phi2);

    const x =
        Math.cos(phi1) * Math.sin(phi2) -
        Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLon);

    const angle = Math.atan2(y, x);

    return (angle * 180 / Math.PI + 360) % 360;
}

const direction = bearing(
    30.3165, 78.0322,
    30.3250, 78.0400
);

console.log("Bearing:", direction.toFixed(2), "degrees");

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km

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

const distance = haversineDistance(
    30.3165, 78.0322,
    30.3250, 78.0400
);

console.log("Distance:", distance.toFixed(2), "km");

function crossTrackDistance(latA, lonA, latB, lonB, latD, lonD) {
    const R = 6371; // Earth radius in km

    const distanceAD = haversineDistance(
        latA, lonA, latD, lonD
    );

    const distanceAB = haversineDistance(
        latA, lonA, latB, lonB
    );

    const bearingAD = bearing(latA, lonA, latD, lonD);
    const bearingAB = bearing(latA, lonA, latB, lonB);

    const deltaAD = distanceAD / R;
    const deltaAB = distanceAB / R;

    const angleDifference =
        (bearingAD - bearingAB) * Math.PI / 180;

    const crossTrack = Math.asin(
        Math.sin(deltaAD) * Math.sin(angleDifference)
    ) * R;

    const alongTrack = Math.atan2(
        Math.sin(deltaAD) * Math.cos(angleDifference),
        Math.cos(deltaAD)
    ) * R;

    // Driver route start se pehle hai
    if (alongTrack < 0) {
        return haversineDistance(latA, lonA, latD, lonD);
    }

    // Driver route end ke aage hai
    if (alongTrack > distanceAB) {
        return haversineDistance(latB, lonB, latD, lonD);
    }

    // Driver route segment ke beech mein hai
    return Math.abs(crossTrack);
}
const routeStart = {
    lat: 30.3165,
    lon: 78.0322
};

const routeEnd = {
    lat: 30.3300,
    lon: 78.0500
};

const driver = {

    lat: 30.32325,
    lon: 78.0411
};

const deviation = crossTrackDistance(
    routeStart.lat, routeStart.lon,
    routeEnd.lat, routeEnd.lon,
    driver.lat, driver.lon
);

console.log(
    "Cross-Track Distance:",
    (deviation * 1000).toFixed(2),
    "meters"
);

const threshold = 100; // 100 metres

const deviationMeters = deviation * 1000;

if (deviationMeters > threshold) {
    console.log("WARNING: Driver is off the planned route!");
} else {
    console.log("Driver is following the planned route.");
}
module.exports={
    bearing,
    haversineDistance,
    crossTrackDistance
};