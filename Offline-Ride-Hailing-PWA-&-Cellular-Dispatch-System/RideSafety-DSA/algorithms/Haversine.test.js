const { haversineDistance } = require("./Haversine");

test("same GPS location should have zero distance", () => {
    const distance = haversineDistance(
        30.3165, 78.0322,
        30.3165, 78.0322
    );

    expect(distance).toBeCloseTo(0);
});

test("distance should be positive for different locations", () => {
    const distance = haversineDistance(
        30.3165, 78.0322,
        30.3250, 78.0400
    );

    expect(distance).toBeGreaterThan(0);
});