// Create a function that validates user input

function validateUserInput(input) {
  try {
    if (input === null || input === undefined) {
      throw new Error("Input cannot be null or undefined");
    }

    if (typeof input !== "string") {
      throw new TypeError("Input must be a string");
    }

    const trimmed = input.trim();
    if (trimmed.length === 0) {
      throw new Error("Input cannot be empty");
    }

    if (trimmed.length < 3) {
      throw new Error("Input must be at least 3 characters");
    }

    console.log(`Validation passed: "${trimmed}"`);
    return true;
  } catch (error) {
    console.error(`Validation failed: ${error.message}`);
    return false;
  }
}

// Create a function that demonstrates multiple error types

function demonstrateErrors(testCase) {
  try {
    console.log(`\n--- Testing Case: ${testCase} ---`);

    switch (testCase) {
      case "ReferenceError":
        console.log(notDefinedVariable);
        break;

      case "TypeError":
        let num = 42;
        num.toUpperCase(); 
        break;

      case "RangeError":
        let arr = new Array(-5); 
        break;

      case "Custom":
        throw new Error("This is a custom error I created");

      default:
        console.log("No error triggered - valid case");
    }
  } catch (error) {
    if (error instanceof ReferenceError) {
      console.error("Caught ReferenceError:", error.message);
    } else if (error instanceof TypeError) {
      console.error("Caught TypeError:", error.message);
    } else if (error instanceof RangeError) {
      console.error("Caught RangeError:", error.message);
    } else {
      console.error("Caught Generic Error:", error.message);
    }
  } finally {
    console.log("Finally block: This always runs for cleanup");
  }
}

//Create a collection of helper functions for string manipulation

const StringHelpers = {
  capitalize: (str) => {
    if (typeof str !== "string" || str.length === 0) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  reverse: (str) => {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
  },

  truncate: (str, maxLength) => {
    if (typeof str !== "string") return "";
    return str.length <= maxLength ? str : str.slice(0, maxLength) + "...";
  },

  countWords: (str) => {
    if (typeof str !== "string" || str.trim() === "") return 0;
    return str.trim().split(/\s+/).length;
  },

  isEmail: (str) => {
    if (typeof str !== "string") return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
  },
};

// Create helper functions for array operations
const ArrayHelpers = {
  removeDuplicates: (arr) => {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
  },

  shuffle: (arr) => {
    if (!Array.isArray(arr)) return [];
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  },

  sum: (arr) => {
    if (!Array.isArray(arr)) return 0;
    return arr.reduce(
      (sum, val) => (typeof val === "number" ? sum + val : sum),
      0,
    );
  },

  findMax: (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const numbers = arr.filter((n) => typeof n === "number");
    return numbers.length ? Math.max(...numbers) : null;
  },

  chunk: (arr, size) => {
    if (!Array.isArray(arr) || size <= 0) return [];
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },
};

console.log("=== ERROR HANDLING & HELPER FUNCTIONS DEMO ===");

console.log("1. Testing Input Validation:");
validateUserInput("Saajidah");
validateUserInput("");
validateUserInput(123);
validateUserInput("abc");

demonstrateErrors("ReferenceError");
demonstrateErrors("TypeError");
demonstrateErrors("RangeError");
demonstrateErrors("Custom");

console.log("2. Testing String Helpers:");
console.log("Capitalize:", StringHelpers.capitalize("hello world"));
console.log("Reverse:", StringHelpers.reverse("JavaScript"));
console.log("Truncate:", StringHelpers.truncate("Hi my name is Saajidah Abrahams", 14));
console.log("Word Count:", StringHelpers.countWords("Do you know how many words there are in this sentence?"));
console.log("Is Email:", StringHelpers.isEmail("lola@example.com"));

console.log("3. Testing Array Helpers:");
console.log(
  "Remove Duplicates:",
  ArrayHelpers.removeDuplicates([1, 2, 2, 3, 4, 4, 5]),
);
console.log("Shuffle:", ArrayHelpers.shuffle([1, 2, 3, 4, 5]));
console.log("Sum:", ArrayHelpers.sum([10, 20, "Hello", 30]));
console.log("Max:", ArrayHelpers.findMax([3, 7, 2, 9, 1]));
console.log("Chunk:", ArrayHelpers.chunk([1, 2, 3, 4, 5, 6, 7], 3));
