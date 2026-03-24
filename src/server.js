import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n  🚀 Server running on http://localhost:${PORT}`);
  console.log(`  📦 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`  🗄️  MongoDB URI: ${process.env.MONGODB_URI?.replace(/\/\/.*@/, "//***@") || "not set"}\n`);
});
