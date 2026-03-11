// National Parks Data Lab - Starter File
// U.S. National Park Service Data Analysis Practice
//
// Work through each task in order.
// Your results appear on the page in the browser.
// Save this file and refresh the browser after each change.
//
// Three display functions are available (defined in display.js):
//
//   showSection("title")            - adds a labeled section header to the page
//   show("label", value)            - displays any value on the page
//   showTable("label", array)       - displays an array of objects as a table
//
// Loop tasks still use console.log() inside the loop body.
// Open DevTools (F12 / Cmd+Option+I) to see console output.

// ============================================================
// PART 1: ARRAYS
// ============================================================

showSection("Part 1: Arrays");

// ---- Task 1: Create an Array ----
// Create a const variable called parkNames.
// Assign it an array of at least 6 U.S. national park names as strings.
// Display the array using show().

// TODO: Create the parkNames array here
const parkNames = [
  "Yellowstone",
  "Yosemite",
  "Grand Canyon",
  "Zion",
  "Acadia",
  "Great Smokey Mountains",
];

// TODO: show("Task 1: Parks Array", parkNames)
show(parkNames, "Yosemite");

// ---- Task 2: Access Elements by Index ----
// Remember: the first element is at index 0.
// Display the first park, the last park, and any park in the middle.
// Hint: use parkNames.length - 1 to get the index of the last item.
// Use show() for each one.

// TODO: show the first park using bracket notation
show(parkNames, parkNames[0]);

// TODO: show the last park using parkNames.length - 1
show(parkNames, parkNames[parkNames.length - 1]);

// TODO: show any park in the middle
show(parkNames, parkNames[Math.floor(parkNames.length / 3)]);

// ---- Task 3: Loop with a Standard for Loop ----
// Write a for loop that goes through every item in parkNames.
// Inside the loop, use console.log() to log: "Park #0: Yellowstone", etc.
// Use the index variable to show the position number and the value.

showSection("Task 3: Standard for Loop (check console)");

// TODO: Write a for loop here
for (let i = 0; i < parkNames.length; i++) {
  console.log(`Park #${i}: ${parkNames[i]}`);
}

// ---- Task 4: Loop with for...of ----
// Write a for...of loop that goes through every item in parkNames.
// Use console.log() inside the loop to log each park name.

showSection("Task 4: for...of Loop (check console)");

// TODO: Write a for...of loop here
for (park of parkNames) {
  console.log(park);
}
// ---- Task 5: Loop with forEach ----
// Call .forEach() on parkNames.
// Pass a function that receives each park name and logs it with console.log().

showSection("Task 5: forEach (check console)");

// TODO: Call parkNames.forEach() here
parkNames.forEach((e) => console.log(`(forEach) ${e}`));

// ---- Task 6: Use map() to Transform the Array ----
// Use .map() to create a new array called officialNames.
// Each item should be the park name with " National Park" added to the end.
// Example: "Yellowstone" becomes "Yellowstone National Park"
// Show both the original and the new array. The original should not change.

// TODO: Create officialNames using .map()
const officialNames = parkNames.map((parks) => {
  return `${parks} National Park`;
});
// TODO: show("Task 6: Original parkNames (unchanged)", parkNames)
show("Task 6: Original parkNames (unchanged)", parkNames);

// TODO: show("Task 6: officialNames from map()", officialNames)
show("Task 6: officialNames from map()", officialNames);
// ---- Task 7: Use filter() to Narrow Down ----
// Use .filter() to create a new array called longParkNames.
// Include only park names that are longer than 7 characters.
// Show the new array.

// TODO: Create longParkNames using .filter()
const longParkNames = parkNames.filter((longNames) => longNames.length > 7);

// TODO: show("Task 7: Names longer than 7 characters", longParkNames)
show("Task 7: Names longer than 7 characters", longParkNames);

// ---- Task 8: Use find() to Locate One Item ----
// Use .find() on parkNames to get the first park name that starts with "G".
// Store the result in a variable called firstGPark.
// Show the result.
// Note: find() returns a single value, not an array.

// TODO: Use .find() here
const firstGPark = parkNames.find((gNames) => gNames[0] === "G");

// TODO: show("Task 8: First park starting with G", firstGPark)
show("Task 8: First park starting with G", firstGPark);

// ============================================================
// PART 2: OBJECTS
// ============================================================

showSection("Part 2: Objects");

// ---- Task 9: Create an Empty Object and Add Properties ----
// Create a const variable called myPark assigned to an empty object {}.
// Then, on separate lines, add these properties one at a time:
//   name, state, established (a year), entranceFee (a number), isWilderness (true)
// Show myPark after adding all the properties.
// TODO: Create myPark as an empty object
// TODO: Add name, state, established, entranceFee, isWilderness properties
const myPark = {
  name: "Hanover Park",
  state: "Cape Town",
  established: "1928",
  entranceFee: 500,
  isWilderness: true,
};

// TODO: show("Task 9: myPark (built property by property)", myPark)
show("Task 9: myPark (built property by property)", myPark);

// ---- Task 10: Create an Object with Literal Notation ----
// Create a const variable called otherPark using object literal notation.
// Define these properties inside the curly braces:
//   name, state, established, entranceFee
// Also add a property with a space in its name: "managed by" set to "National Park Service"
// Also add a nested object called location with properties: region and latitude
// Show otherPark after creating it.

// TODO: Create otherPark with object literal notation here
const otherPark = {
  name: "Grassy Park",
  state: "Cape Town",
  established: 1934,
  entranceFee: 300,
  "managed by": "Rayner",
  "National Park Service": true,
  location: {
    region: "South Africa",
    latitude: "36.1",
  },
};
// TODO: show("Task 10: otherPark (object literal)", otherPark)
show("otherPark (object literal)", otherPark);

// ---- Task 11: Dot Notation Access ----
// Show the name and the established year from otherPark using dot notation.
show(
  "otherPark name and establishment",
  otherPark.name + ", " + otherPark.established,
);
// TODO: show("Task 11: otherPark.name", otherPark.name)

// TODO: show("Task 11: otherPark.established", otherPark.established)

// ---- Task 12: Bracket Notation Access ----
// Show the state and the entranceFee from otherPark using bracket notation.
// Then create a variable called propertyToAccess set to the string "name"
// and use that variable inside bracket notation to access the property.

// TODO: show("Task 12: otherPark[\"state\"]", otherPark["state"])
// TODO: show("Task 12: otherPark[\"entranceFee\"]", otherPark["entranceFee"])
show(
  'Task 12: otherPark["state"] and ["entranceFee"]',
  otherPark["state"] + ", " + otherPark["entranceFee"],
);

// TODO: Create propertyToAccess and use it inside bracket notation
const propertyToAccess = "name";
show("Task 12: otherPark 'propertyToAccess' ", otherPark[propertyToAccess]);
// ---- Task 13: Access a Property with a Space in the Name ----
// Dot notation causes a SyntaxError for property names that contain a space.
// Use bracket notation to show the value of the "managed by" property.

// TODO: show('Task 13: otherPark [\"managed by\"]", otherPark["managed by"]);

show('Task 13: otherPark "managed by"', otherPark["managed by"]);

// ---- Task 14: Delete a Property ----
// Use the delete keyword to remove the entranceFee property from otherPark.
// Show the value of otherPark.entranceFee before and after deletion.
// Show the full otherPark object after deletion to confirm it is gone.

// TODO: show the value of entranceFee BEFORE delete
show("Task 14: otherPark entranceFee", otherPark.entranceFee);

delete otherPark.entranceFee;

// TODO: show the value of entranceFee AFTER delete (should be undefined)
show("Task 14: entrance fee deleted (undefined)", otherPark.entranceFee);

// TODO: show the full otherPark object
show("Task 14: Full otherPark object", otherPark);

// ---- Task 15: Access Nested Objects ----
// Access the region value inside otherPark.location.
// First do i tthe longhand way (using an intermediate variable),
// then do it the shorthand way (chained dot notation).
// Show both results.

// TODO: Longhand - store otherPark.location in a variable, then access region from it

// TODO: show the region value from your intermediate variable
let longHand = otherPark["location"]["region"];
show("Task 15 Longhand", longHand);
// TODO: show("Task 15 shorthand", otherPark.location.region)
let shortHand = otherPark.location.region;
show("Task 15 Shorthand", shortHand);

// ---- Task 16: Add a Method to an Object ----
// Add a method called getDescription to myPark.
// The method should return a sentence like:
//   "Yellowstone was established in 1872 in Wyoming"
// Call the method and show the result.

// TODO: Add a getDescription method to myPark
// Hint: myPark.getDescription = function() { ... }
myPark.getDescription = () => {
  return "Yellowstone was established in 1872 in Wyoming";
};

show("Task 16: myPark.getDescription()", myPark.getDescription());

// ---- Task 17: Use 'this' Inside a Method ----
// Create a new const variable called featuredPark using object literal notation.
// Give it: name, state, established, annualVisitors, and two methods:
//   getLabel    - returns "[name] National Park ([state])"
//   getAge      - returns how many years since it was established (use 2026)
// Inside both methods, use the 'this' keyword.
// Show both method results.
//
// Important: use the 'function' keyword, not an arrow function.
// Arrow functions do not have their own 'this'.

// TODO: Create featuredPark with getLabel and getAge methods using 'this'
const featuredPark = {
  name: "Sun-City",
  state: "Joburg",
  established: 1918,
  annualVisitors: 40000,
  getLabel() {
    return this.name + " National Park, " + this.state;
  },
  getAge() {
    return `${2026 - this.established} years established`;
  },
};

// TODO: show("Task 17: featuredPark.getLabel()", featuredPark.getLabel())
show("Task 17: featuredPark.getLabel()", featuredPark.getLabel());

// TODO: show("Task 17: featuredPark.getAge()", featuredPark.getAge())
show("Task 17: featuredPark.getAge()", featuredPark.getAge());

// ============================================================
// PART 3: ARRAYS OF OBJECTS
// ============================================================

showSection("Part 3: Arrays of Objects");

// ---- Task 18: Create an Array of Park Objects ----
// Create a const variable called parks.
// Assign it an array of at least 5 park objects.
// Each object should have: name, state, established, areaSqMiles, annualVisitors, entranceFee
// Display the array as a table using showTable().

// TODO: Create the parks array of park objects
const parks = [
  {
    name: "Gray Park",
    state: "KZN",
    established: "2004",
    areaSqMiles: 306.6,
    annualVisitors: 175600,
    entranceFee: 0,
  },
  {
    name: "Sun-City",
    state: "Joburg",
    established: "1991",
    areaSqMiles: 208.6,
    annualVisitors: 275600,
    entranceFee: 60,
  },
  {
    name: "Green-point park",
    state: "Cape Town",
    established: "1990",
    areaSqMiles: 706.6,
    annualVisitors: 1805600,
    entranceFee: 0,
  },
  {
    name: "Table Mountain",
    state: "Cape Town",
    established: "1998",
    areaSqMiles: 569.6,
    annualVisitors: 4689600,
    entranceFee: 80,
  },
  {
    name: "Kruger",
    state: "KZN",
    established: "1988",
    areaSqMiles: 406.6,
    annualVisitors: 125600,
    entranceFee: 60,
  },
];

// TODO: showTable("Task 18: Parks Inventory", parks)
showTable("Task 18: Parks Inventory", parks);

// ---- Task 19: Loop Through the Array of Objects ----
// Use .forEach() to loop through parks.
// For each park, use console.log() to log a sentence like:
//   "Yellowstone (Wyoming) - Est. 1872"

showSection("Task 19: Loop through Parks (check console)");

// TODO: Loop through parks with .forEach() and console.log each one
parks.forEach((park) => {
  console.log(`${park.name} - Est. ${park.established}`);
});

// ---- Task 20: Filter the Parks Array ----
// Use .filter() twice:
//   1. Create freeParks - parks where entranceFee === 0
//   2. Create busyParks - parks where annualVisitors > 4000000
// Show both results as tables using showTable().

// TODO: Create freeParks using .filter()
const freeParks = parks.filter((free) => {
  return free.entranceFee === 0;
});

showTable("Task 20: Free parks", freeParks);

// TODO: Create busyParks using .filter()
const busyParks = parks.filter((busy) => {
  return busy.annualVisitors > 4000000;
});

// TODO: showTable("Task 20: Busy parks (4M+ visitors)", busyParks)
showTable("Task 20: Busy parks (4M+ visitors)", busyParks);

// ---- Task 21: Map the Parks Array to Labels ----
// Use .map() to create a new array called parkLabels.
// Each item should be a string in the format:
//   "Yellowstone - Wyoming (1872)"
// Show the result using show().

// TODO: Create parkLabels using .map()
const parkLabels = parks.map((Lables) => {
  return `${Lables.name} - ${Lables.state} ${Lables.established}`;
});

show("Task 21: Park labels from map()", parkLabels);

// ============================================================
// PART 4: OBJECT MANIPULATION
// ============================================================

showSection("Part 4: Object Manipulation");

// ---- Task 22: Copy an Object with Object.assign() ----
// Create a const variable called basePark with at least 4 properties.
// Use Object.assign() to create a copy called updatedPark.
//   Syntax: Object.assign({}, sourceObject)
// Change one property on updatedPark.
// Show both objects to confirm the original was not affected.

// TODO: Create basePark
const basePark = {
  name: "Danie Kraven",
  city: "Bellville",
  state: "Cape Town",
  areaSqMiles: 258.6,
};
// TODO: Copy it into updatedPark using Object.assign({}, basePark)
const updatedPark = Object.assign({}, basePark);
// TODO: Change one property on updatedPark
updatedPark.city = "Kravenby";
show("Task 22: Original basePark (unchanged)", basePark);
show("Task 22: updatedPark with changed property", updatedPark);

// ---- Task 23: Reference vs Value ----
// Part A: Primitive copy by value
//   Create a let variable called originalFee set to 35.
//   Assign it to a new let variable called saleFee.
//   Change saleFee to 0.
//   Show both - originalFee should still be 35.
let originalFee = 35;
let saleFee = 0;
show("Task 23: saleFee and originalFee", saleFee + originalFee);
// Part B: Object copy by reference
//   Create a const called parkA with name and entranceFee properties.
//   Assign parkA to a new const called parkB (plain = assignment, no Object.assign).
//   Change entranceFee on parkB.
//   Show both - what do you notice about parkA?
const parkA = {
  entranceFee: 400,
};
const parkB = parkA;
parkB.entranceFee = 0;

show("parkA fee", parkA.entranceFee); //parkA manipulated to free entranceFee

//parkA entranceFee n

// Part C: Object equality
//   Create park1 and park2 with identical properties but as separate objects.
//   Show park1 === park2 - what does it return and why?

// TODO: Part A - primitive copy demo
const park1 = {
  annualVisitors: 2000000,
};
const park2 = {
  annualVisitors: 2000000,
};

show("park1 === park2", park1 === park2);

// ---- Task 24: const with Objects and Arrays ----
// Part A: Create a const object called myFavoritePark with a name property.
//   Change the name property to something different.
//   Show that the change worked.
const myFavoritePark = {
  name: "Name",
  make: "red",
};
show("Task 24: myFavoritePark before:", myFavoritePark.name);

myFavoritePark.name = "NOname";
show("myFavoritePark after:", myFavoritePark.name);

// Part B: Write the line that would try to reassign myFavoritePark to a new object.
//   Comment it out so the file still runs.
//   Add a comment explaining what error it would throw.
// const thisFavoritePark = myFavoritePark.map((isLables) => {
//   return `and ${isLables}`;
// });
show("map", myFavoritePark);

// EXPLANATION:
// .map() is an Array method.
// Objects do not have a .map() method. If you try to map over an object, JavaScript will throw an error: TypeError: myFavoritePark.map is not a function.

// Part C: Create a const array called parkList with two park names.
//   Push a third park name onto it using .push().
//   Show that the new item is there.

// TODO: Part A - mutating a const object

// TODO: Part B - commented-out reassignment with error explanation

// TODO: Part C - mutating a const array

const parkList = ["Yellowstone", "Yosemite"];
parkList.push("Grand Canyon");

show("Updated Park List:", parkList);
// TODO: show("Task 24 Part C: parkList after .push()", parkList)
showSection("Complete");
