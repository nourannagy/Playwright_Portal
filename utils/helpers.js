function generateRandomUSSDCode() {
  const randomNum = Math.floor(1000 + Math.random() * 9000); // 4-digit random number
  return `*${randomNum}#`; // Example: *1234#
}

export { generateRandomUSSDCode };