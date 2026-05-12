// Task 1: Create a multi-dimensional array with nine items
// We will create 3 shelves (rows) with 3 items each (columns)
const library = [
    ["The Hobbit", "The Matrix", "Dune"],              // Shelf 0
    ["1984", "Inception", "Interstellar"],             // Shelf 1
    ["The Great Gatsby", "Toy Story", "The Shining"]   // Shelf 2
];

// Task 2: Access and log all elements using bracket notation with numbers
console.log("--- Task 2: Hardcoded Numbers ---");
console.log(library[0][0], library[0][1], library[0][2]);
console.log(library[1][0], library[1][1], library[1][2]);
console.log(library[2][0], library[2][1], library[2][2]);

// Task 3: Access and log all elements using bracket notation with variables
console.log("\n--- Task 3: Variables as Indices ---");
for (let row = 0; row < library.length; row++) {
    for (let item = 0; item < library[row].length; item++) {
        console.log(`Shelf ${row}, Item ${item}:`, library[row][item]);
    }
}

// Task 4: Write a loop that prints all items on the second shelf
// Note: The second shelf is at index 1
console.log("\n--- Task 4: Items on the Second Shelf ---");
let secondShelf = 1;
for (let i = 0; i < library[secondShelf].length; i++) {
    console.log("Item:", library[secondShelf][i]);
}