const {
    bearing,
    haversineDistance,
    crossTrackDistance
} = require("./CrossTrack");

test("Haversine distance should be zero for the same location", () => {
    const distance = haversineDistance(
        30.3165, 78.0322,
        30.3165, 78.0322
    );

    expect(distance).toBeCloseTo(0);
});

test("Bearing should be a valid angle", () => {
    const angle = bearing(
        30.3165, 78.0322,
        30.3300, 78.0500
    );

    expect(angle).toBeGreaterThanOrEqual(0);
    expect(angle).toBeLessThanOrEqual(360);
});

test("Cross-track distance should not be negative", () => {
    const distance = crossTrackDistance(
        30.3165, 78.0322,
        30.3300, 78.0500,
        30.3250, 78.0400
    );

    expect(distance).toBeGreaterThanOrEqual(0);
});
