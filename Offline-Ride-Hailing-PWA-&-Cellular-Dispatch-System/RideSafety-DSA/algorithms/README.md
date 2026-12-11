RideSafety – DSA & Algorithms

Project Overview

RideSafety is a ride-hailing safety project. This module implements data structures and algorithms for nearby-driver searching, distance calculation, driver ranking, route-deviation detection, and performance benchmarking.

Technologies Used

- JavaScript
- Node.js
- Visual Studio Code

Algorithms Implemented

1. QuadTree

Divides a 2D area into four smaller regions to organize location points and search within a specified area.

Main functions: "insert()", "subdivide()", "query()", "KNearest()", "show()"

2. Min-Heap

Stores drivers according to their distance and allows the driver with the smallest distance to be retrieved first.

Main functions: "insert()", "heapifyUp()", "extractMin()", "heapifyDown()"

3. Haversine Distance

Calculates the approximate distance along Earth's surface between two GPS coordinates.

Function: "haversineDistance()"

4. Driver Ranking

Calculates the distance between the user and sample drivers, then uses a Min-Heap to select the nearest driver.

5. Cross-Track Distance

Calculates the distance of a driver's position from a planned great-circle route line using GPS coordinates and bearings.

The route-deviation test uses a configurable example threshold of 100 metres.

6. Benchmarking

6. Benchmarking

Compares Linear Search and QuadTree search using generated sample points. The benchmark measures tree construction time and average search time.

The project also benchmarks nearest-driver search using Haversine distance and compares the nearest 5 drivers returned by Linear Search and QuadTree.

In one observed run with 5,000 generated GPS points:

- Linear nearest search: 2.1350 ms
- QuadTree nearest search: 0.6881 ms
- Results match: true

Timings depend on the computer, generated data, and test conditions. These results are examples, not guaranteed performance figures.

How to Run

Open the terminal in the "algorithms" folder and run:

node QuadTree.js
node MinHeap.js
node Haversine.js
node DriverRanking.js
node CrossTrack.js
node Benchmark.js

Important Notes

- Current examples use sample coordinates and generated test data.
- Haversine distance is straight-line surface distance, not road distance.
- Cross-track distance currently measures distance from a great-circle route line; full road-route deviation may require checking multiple route segments.
- Benchmarking compares search performance; it does not represent real-world GPS performance.

Automated Testing

This project uses Jest to test the correctness of its algorithms.

Installation

Install the development dependencies:

npm install --save-dev jest

Run Tests

Run all automated tests using:

npm test

Test Files

- "Haversine.test.js" — tests GPS distance calculations.
- "MinHeap.test.js" — tests minimum-distance driver selection.
- "QuadTree.test.js" — tests point insertion and spatial searching.
- "CrossTrack.test.js" — tests bearing and cross-track distance calculations.

Expected Results

The current test suite contains 4 test files and 12 test cases. All 4 test suites and all 12 test cases passed in the latest test run.

Benchmark

Run the performance comparison using:

node Benchmark.js

The benchmark compares Linear Search and QuadTree search using sample driver coordinates. Search results should match for the same dataset and search area.
