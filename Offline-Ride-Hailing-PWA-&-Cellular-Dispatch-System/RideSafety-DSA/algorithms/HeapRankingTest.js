const MinHeap = require("./MinHeap");

const drivers = new MinHeap();

drivers.insert({
    name: "Driver A",
    distance: 2,
    rating: 4.5,
    waitTime: 5
});

drivers.insert({
    name: "Driver B",
    distance: 3,
    rating: 5,
    waitTime: 2
});

drivers.insert({
    name: "Driver C",
    distance: 1,
    rating: 3.5,
    waitTime: 8
});

console.log("Best Ranked Drivers:");

let driver;

while ((driver = drivers.extractMin()) !== null) {
    console.log(
        driver.name,
        "Score:",
        driver.score.toFixed(2)
    );
}