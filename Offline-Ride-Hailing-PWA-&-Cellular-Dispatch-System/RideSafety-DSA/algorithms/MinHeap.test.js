const MinHeap = require("./MinHeap");

test("extractMin should return the driver with the smallest distance", () => {
    const heap = new MinHeap();

    heap.insert({ name: "Driver A", distance: 5 });
    heap.insert({ name: "Driver B", distance: 2 });
    heap.insert({ name: "Driver C", distance: 8 });
    heap.insert({ name: "Driver D", distance: 1 });

    const nearest = heap.extractMin();

    expect(nearest.name).toBe("Driver D");
    expect(nearest.distance).toBe(1);
});

test("extractMin should return null when heap is empty", () => {
    const heap = new MinHeap();

    expect(heap.extractMin()).toBeNull();
});