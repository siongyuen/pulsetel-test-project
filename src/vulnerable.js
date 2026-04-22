// Deliberately vulnerable code for testing
const password = "hardcoded_password_123";
const apiKey = "sk-live-1234567890abcdef";

function connectToDatabase() {
  // Hardcoded credentials - security issue
  return {
    host: "localhost",
    user: "admin",
    password: password
  };
}

module.exports = { connectToDatabase };
