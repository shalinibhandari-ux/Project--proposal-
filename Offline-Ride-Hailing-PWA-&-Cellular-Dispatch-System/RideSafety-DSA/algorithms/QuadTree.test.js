const { Point, Boundary, QuadTree } = require("./QuadTree");

test("QuadTree should insert a point successfully", () => {
    const boundary = new Boundary(0, 0, 100, 100);
    const tree = new QuadTree(boundary, 4);

    const point = new Point(10, 20, "Driver A");

    expect(tree.insert(point)).toBe(true);
});

test("QuadTree should find points inside the search area", () => {
    const tree = new QuadTree(
        new Boundary(0, 0, 100, 100),
        4
    );

    tree.insert(new Point(10, 20, "Driver A"));
    tree.insert(new Point(30, 40, "Driver B"));
    tree.insert(new Point(80, 80, "Driver C"));

    const results = tree.query(
        new Boundary(20, 30, 30, 30)
    );

    const names = results.map(point => point.driver);

    expect(names).toContain("Driver B");
    expect(names).not.toContain("Driver C");
});

test("QuadTree should reject a point outside its boundary", () => {
    const tree = new QuadTree(new Boundary(0, 0, 100, 100), 4);
    const point = new Point(150, 150, "Outside Driver");

    expect(tree.insert(point)).toBe(false);
});

test("QuadTree should return an empty result when no points match", () => {
    const tree = new QuadTree(new Boundary(0, 0, 100, 100), 4);

    const results = tree.query(new Boundary(80, 80, 5, 5));

    expect(results).toEqual([]);
});

test("kNearest should return the nearest drivers in order", () => {
    const tree = new QuadTree(new Boundary(0, 0, 100, 100), 4);

    tree.insert(new Point(10, 10, "Driver A"));
    tree.insert(new Point(20, 20, "Driver B"));
    tree.insert(new Point(80, 80, "Driver C"));

    const distance = (x1, y1, x2, y2) =>
        Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

    const results = tree.kNearest(
        { x: 12, y: 12 },
        2,
        distance
    );

    expect(results.map(item => item.point.driver)).toEqual([
        "Driver A",
        "Driver B"
    ]);
});