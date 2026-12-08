const path = require("path");

// Lets us import from "@/..." instead of long relative paths.
module.exports = {
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
};
