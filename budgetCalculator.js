// Budget Management Functions
// Junior Developer Task - Personal Budget Tools

// Function 1: Calculate 10% tax on an amount
function calculateTax(amount) {
    return amount * 0.10;
}

// Function 2: Convert text to uppercase
function convertToUpperCase(text) {
    return text.toUpperCase();
}

// Function 3: Find the maximum of two numbers
function findMaximum(num1, num2) {
    return Math.max(num1, num2);
}

// Function 4: Check if a word is a palindrome
function isPalindrome(word) {
    const cleanWord = word.toLowerCase();
    const reversedWord = cleanWord.split('').reverse().join('');
    return cleanWord === reversedWord;
}

// Function 5: Calculate discounted price
function calculateDiscountedPrice(originalPrice, discountPercentage) {
    const discountAmount = originalPrice * (discountPercentage / 100);
    return originalPrice - discountAmount;
}

// Example usage and testing
console.log("=== Budget Calculator Functions ===");

// Test calculateTax
console.log("Tax on $100:", calculateTax(100)); // Should return 10

// Test convertToUpperCase
console.log("Uppercase 'budget':", convertToUpperCase("budget")); // Should return "BUDGET"

// Test findMaximum
console.log("Max of 50 and 75:", findMaximum(50, 75)); // Should return 75

// Test isPalindrome
console.log("Is 'racecar' a palindrome?", isPalindrome("racecar")); // Should return true
console.log("Is 'budget' a palindrome?", isPalindrome("budget")); // Should return false

// Test calculateDiscountedPrice
console.log("$100 with 20% discount:", calculateDiscountedPrice(100, 20)); // Should return 80