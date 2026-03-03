// at() - Access an element at a specific index
let atArray = [10, 20, 30, 40];
document.getElementById("atMethod").innerHTML = "Element at index 2: " + atArray.at(2);
// Output: 30
// pop() - Removes the last element from the array
let popArray = [10, 20, 30];
popArray.pop();
document.getElementById("popMethod").innerHTML = "After Pop: " + popArray;
// Output: [10, 20]

// push() - Adds an element to the end of the array
let pushArray = [1, 2, 3];
pushArray.push(4);
document.getElementById("pushMethod").innerHTML = "After Push: " + pushArray;
// Output: [1, 2, 3, 4]

// length - Returns the number of elements in an array
document.getElementById("lengthMethod").innerHTML = "Length of pushArray: " + pushArray.length;
// Output: 4

// join() - Converts array elements into a string
document.getElementById("joinMethod").innerHTML = "Joined pushArray: " + pushArray.join(" - ");
// Output: "1 - 2 - 3 - 4"

// slice() - Removes elements before and including the element specified
let sliceArray = [10, 20, 30, 40];
document.getElementById("sliceMethod").innerHTML = "After Slice(2): " + sliceArray.slice(2);
// Output: [30, 40]

// delete - Deletes an element from the array but leaves an empty space
let deleteArray = [1, 2, 3];
delete deleteArray[1];
document.getElementById("deleteMethod").innerHTML = "After Delete: " + deleteArray;
// Output: [1, empty, 3]

// copyWithin() - Copies elements within the array
let copyWithinArray = [1, 2, 3, 4];
copyWithinArray.copyWithin(1, 2);
document.getElementById("copyWithinMethod").innerHTML = "After CopyWithin: " + copyWithinArray;
// Output: [1, 3, 4, 4]

// flat() - Flattens a nested array
let nestedArray = [[1, 2], [3, 4]];
document.getElementById("flatMethod").innerHTML = "After Flat: " + nestedArray.flat();
// Output: [1, 2, 3, 4]

// splice() - Removes and replaces elements
let spliceArray = ["A", "B", "C", "D"];
spliceArray.splice(1, 2, "X", "Y");
document.getElementById("spliceMethod").innerHTML = "After Splice: " + spliceArray;
// Output: ["A", "X", "Y", "D"]

// toSpliced() - Returns a new array with removed elements
document.getElementById("toSplicedMethod").innerHTML = "After toSpliced: " + spliceArray.toSpliced(1, 1);
// Output: ["A", "Y", "D"]