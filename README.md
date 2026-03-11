# National Parks Data Lab - JavaScript Practice

This project is a comprehensive exercise in JavaScript fundamentals, focusing on data structures, array methods, and object manipulation. It utilizes a custom display library to render results directly in the browser.

## 📋 Tasks Overview

### Part 1: Arrays
* **Initialization:** Created a `parkNames` array with 6 major U.S. National Parks.
* **Indexing:** Demonstrated bracket notation access for the first, last, and middle elements.
* **Iteration:**
    * Used a **Standard `for` loop** to log indexed strings.
    * Implemented a **`for...of` loop** for clean value iteration.
    * Used **`.forEach()`** for functional array traversal.
* **Transformation:** * Applied **`.map()`** to create a new array of official park names.
    * Used **`.filter()`** to isolate names longer than 7 characters.
    * Used **`.find()`** to locate the first entry starting with "G".

### Part 2: Objects
* **Creation:** Built objects using both empty-object assignment and **Literal Notation**.
* **Access Methods:**
    * **Dot Notation:** Accessed standard properties (e.g., `myPark.name`).
    * **Bracket Notation:** Accessed properties with spaces (e.g., `otherPark["managed by"]`) and dynamic keys via variables.
* **Manipulation:** Demonstrated the `delete` keyword and nested object access (longhand vs. shorthand).
* **Methods & Context:**
    * Added a `getDescription` method to `myPark`.
    * Created a `featuredPark` object using the `function` keyword to properly utilize the **`this`** keyword for internal property referencing.

### Part 3: Arrays of Objects
* **Data Modeling:** Managed a collection of 5 complex park objects in a `parks` array.
* **Filtering:** Segmented data into `freeParks` (using `=== 0`) and `busyParks` (using `> 4,000,000` visitors).
* **Table Rendering:** Utilized `showTable()` to visualize object data structured for analysis.

### Part 4: Advanced Concepts
* **Object Cloning:** Used `Object.assign()` to perform a shallow copy, ensuring the original object remained unchanged.
* **Reference vs. Value:**
    * Verified that **Primitives** (numbers) copy by value.
    * Verified that **Objects** copy by reference (changing one affects the other).
* **Object Equality:** Proved that two separate objects with identical content are not equal (`===`) because they occupy different memory addresses.
* **`const` Mutability:** Demonstrated that while `const` prevents reassigning a variable, it allows adding/modifying properties within an object or array.

## 🛠️ Environment & Tools
* **`show()`**: Standard display helper.
* **`showTable()`**: Formats object arrays into HTML tables.
* **`showSection()`**: Creates UI headers for better task organization.
* **Developer Tools (F12):** Used for verifying console output during loops.

---
*Created as part of the National Parks Data Analysis Practice.*
