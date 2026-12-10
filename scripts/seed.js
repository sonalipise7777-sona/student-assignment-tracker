const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: ".env.local" });

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const users = mongoose.connection.collection("users");

  const adminExists = await users.findOne({ email: "admin@example.com" });
  if (!adminExists) {
    await users.insertOne({
      name: "Admin",
      email: "admin@example.com",
      password: await bcrypt.hash("admin123", 10),
      role: "admin",
      classname: "",
      isActive: true,
      createdAt: new Date(),
    });
    console.log("✅ Admin created: admin@example.com / admin123");
  } else {
    console.log("ℹ️ Admin already exists");
  }

  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});