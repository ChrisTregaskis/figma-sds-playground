#!/usr/bin/env node

/**
 * Update figma.config.json to point to your new file
 */

import { readFileSync, writeFileSync } from "fs";
import process from "process";

const newFileKey = "eHlKa9vGrA3qiK2GWLIMfL";
const oldFileKey = "J0KLPKXiONDRssXD1AX9Oi";

console.log("🔄 Updating figma.config.json to use your new file...");

// Read the current config
const configPath = "figma.config.json";
const configContent = readFileSync(configPath, "utf8");

// Replace all instances of the old file key with the new one
const updatedContent = configContent.replace(
  /J0KLPKXiONDRssXD1AX9Oi/g,
  newFileKey,
);

// Also update any instances of AGK2EmXnQyn96x6QhbOnXn (looks like an older file key)
const finalContent = updatedContent.replace(
  /AGK2EmXnQyn96x6QhbOnXn/g,
  newFileKey,
);

// Write the updated config
writeFileSync(configPath, finalContent);

console.log("✅ Updated figma.config.json");
console.log(`   Old file key: ${oldFileKey}`);
console.log(`   New file key: ${newFileKey}`);
console.log("");
console.log("🧪 Testing the new connection...");

// Test the connection
import { execSync } from "child_process";

try {
  execSync("npm run script:tokens", {
    encoding: "utf8",
    cwd: process.cwd(),
  });
  console.log("✅ Token sync successful with your new file!");
} catch (error) {
  console.log("❌ Token sync failed:", error.message);
  console.log(
    "💡 Make sure your new file has been published and your token has the right permissions",
  );
}
