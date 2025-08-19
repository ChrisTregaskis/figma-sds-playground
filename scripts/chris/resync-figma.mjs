#!/usr/bin/env node

/**
 * Update to a new Figma file key
 * Usage: node resync-figma.mjs YOUR_NEW_FILE_KEY
 */

import { execSync } from "child_process";
import { readFileSync, unlinkSync, writeFileSync } from "fs";
import process from "process";

const newFileKey = process.argv[2];

if (!newFileKey) {
  console.log("❌ Please provide a file key");
  console.log("Usage: node resync-figma.mjs YOUR_NEW_FILE_KEY");
  console.log("");
  console.log("Get the file key from your Figma URL:");
  console.log("https://www.figma.com/design/YOUR_FILE_KEY/...");
  process.exit(1);
}

console.log(`🔄 Resyncing to new Figma file: ${newFileKey}\n`);

// Load environment variables first
function loadEnv() {
  try {
    const envContent = readFileSync(".env", "utf8");
    envContent.split("\n").forEach((line) => {
      const [key, value] = line.split("=");
      if (key && value) {
        process.env[key] = value;
      }
    });
  } catch (error) {
    // .env doesn't exist yet
  }
}

loadEnv();

// Step 1: Update .env (the correct file)
console.log("1. Updating .env...");
try {
  const envContent = readFileSync(".env", "utf8");
  const newEnvContent = envContent.replace(
    /FIGMA_FILE_KEY=.*/,
    `FIGMA_FILE_KEY=${newFileKey}`,
  );
  writeFileSync(".env", newEnvContent);
  console.log("   ✅ Updated .env");
} catch (error) {
  console.log("   ⚠️  .env not found, creating new one...");
  const accessToken = process.env.FIGMA_ACCESS_TOKEN;
  if (!accessToken) {
    console.log("   ❌ FIGMA_ACCESS_TOKEN not found in environment!");
    console.log(
      "   💡 Please set your FIGMA_ACCESS_TOKEN environment variable first",
    );
    process.exit(1);
  }
  const envContent = `FIGMA_ACCESS_TOKEN=${accessToken}\nFIGMA_FILE_KEY=${newFileKey}`;
  writeFileSync(".env", envContent);
  console.log("   ✅ Created .env");
}

// Step 2: Remove .env.local to avoid confusion
console.log("\n2. Cleaning up .env.local...");
try {
  unlinkSync(".env.local");
  console.log("   ✅ Deleted .env.local (was causing confusion)");
} catch (error) {
  console.log("   ⚠️  .env.local not found (already clean)");
}

// Step 3: Update figma.config.json
console.log("\n3. Updating figma.config.json...");
const configContent = readFileSync("figma.config.json", "utf8");
const oldFileKey = "eHlKa9vGrA3qiK2GWLIMfL"; // Previous key
const newConfigContent = configContent.replace(
  new RegExp(oldFileKey, "g"),
  newFileKey,
);
writeFileSync("figma.config.json", newConfigContent);
console.log("   ✅ Updated figma.config.json");

// Step 4: Clear any cached data
console.log("\n4. Clearing cached data...");
try {
  execSync("rm -f scripts/tokens/tokens.json scripts/tokens/styles.json", {
    stdio: "inherit",
  });
  console.log("   ✅ Cleared token cache");
} catch (error) {
  console.log("   ⚠️  No cache files to clear");
}

// Step 5: Test the connection
console.log("\n5. Testing new connection...");
try {
  execSync("npm run script:tokens:rest", {
    encoding: "utf8",
    stdio: "pipe",
  });
  console.log("   ✅ Token sync successful with new file!");

  // Check if we got the updated color
  const themeContent = readFileSync("src/theme.css", "utf8");
  const brand800Match = themeContent.match(/--sds-color-brand-800:\s*([^;]+);/);
  if (brand800Match) {
    console.log(`   🎨 Current brand-800 color: ${brand800Match[1]}`);

    if (
      brand800Match[1].includes("#0066ff") ||
      brand800Match[1].includes("#0066FF")
    ) {
      console.log("   🎉 SUCCESS! Your blue color is now synced!");
    } else if (brand800Match[1].includes("#2c2c2c")) {
      console.log(
        "   ⚠️  Still showing old gray color. Make sure you saved changes in Figma.",
      );
    } else {
      console.log("   ✅ Color has been updated");
    }
  }
} catch (error) {
  console.log("   ❌ Token sync failed:", error.message);
  console.log("   💡 Make sure your new file has the right permissions");
}

console.log("\n🎯 Next steps:");
console.log("1. If the color updated: refresh your browser (Ctrl+Shift+R)");
console.log("2. If still old color: make sure you saved changes in Figma");
console.log("3. Check your app: npm run app:dev");

console.log(`\n✅ Resync complete for file: ${newFileKey}`);
console.log(
  "📝 Note: Now using .env (not .env.local) - this is the correct file!",
);
