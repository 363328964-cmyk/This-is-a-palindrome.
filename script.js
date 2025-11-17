// using a for loop to create a reverse function that reverses a word
function reverseString(str) {
  let reversedStr = ''; 
  for (let i = str.length - 1; i >= 0; i--) { 
    reversedStr += str[i]; 
  }
  return reversedStr; 
}

// built in reverse function in JS
function handleReverse() {
  // Get the value typed into the input box
  const original = document.getElementById("inputString").value;
  
  // Call your reversal function
  const reversed = reverseString(original);
  
  // Display the results in the output areas
  document.getElementById("originalOutput").textContent = original;
  document.getElementById("reversedOutput").textContent = reversed;
}
