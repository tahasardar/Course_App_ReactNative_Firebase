str = 'Apple.?'
function removeDotsAndSpaces(str) {
  const removedDotsAndSpaces = str.replace(/[.\s?!]/g, '');
  return removedDotsAndSpaces.toLowerCase();
}
console.log(removeDotsAndSpaces(str))

// Example usage

