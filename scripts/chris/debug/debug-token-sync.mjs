#!/usr/bin/env node

/**
 * Debug what the token sync script actually finds
 */

import { execSync } from "child_process";
import { readFileSync } from "fs";
import process from "process";

// Load environment variables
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
    console.log("⚠️  .env.local file not found");
  }
}

loadEnv();

console.log("🔍 Debugging Token Sync\n");

console.log("1. Environment variables:");
console.log(`   FIGMA_FILE_KEY: ${process.env.FIGMA_FILE_KEY}`);
console.log(
  `   FIGMA_ACCESS_TOKEN: ${process.env.FIGMA_ACCESS_TOKEN ? "Set ✅" : "Missing ❌"}`,
);

console.log("\n2. Testing Figma API directly...");

try {
  const curlCommand = `curl -H "X-Figma-Token: ${process.env.FIGMA_ACCESS_TOKEN}" "https://api.figma.com/v1/files/${process.env.FIGMA_FILE_KEY}/variables/local"`;
  const result = execSync(curlCommand, { encoding: "utf8", timeout: 10000 });

  const data = JSON.parse(result);

  if (data.error) {
    console.log("❌ Figma API error:", data.error);
  } else {
    console.log("✅ Figma API connection successful");

    // Look for brand-800 variable
    const variables = data.meta?.variables || {};
    let found = false;

    for (const [id, variable] of Object.entries(variables)) {
      if (variable.name === "Brand/800" || variable.name === "800") {
        console.log(`\n3. Found Brand/800 variable:`);
        console.log(`   ID: ${id}`);
        console.log(`   Name: ${variable.name}`);
        console.log(`   Values:`, variable.valuesByMode);
        found = true;
        break;
      }
    }

    if (!found) {
      console.log("\n3. Brand/800 variable not found. Available variables:");
      Object.entries(variables)
        .slice(0, 10)
        .forEach(([id, variable]) => {
          console.log(`   - ${variable.name} (${id})`);
        });
    }
  }
} catch (error) {
  console.log("❌ API call failed:", error.message);
}

console.log("\n4. Current theme.css status:");
try {
  const themeContent = readFileSync("src/theme.css", "utf8");
  const brand800Match = themeContent.match(/--sds-color-brand-800:\s*([^;]+);/);
  console.log(
    `   Current value: ${brand800Match ? brand800Match[1] : "Not found"}`,
  );
} catch (error) {
  console.log("   ❌ Cannot read theme.css");
}

console.log("\n💡 Next steps:");
console.log("1. Try: npm run script:tokens:rest");
console.log(
  "2. If that fails, the variable might have a different name in Figma",
);
console.log("3. Check if your Figma file was saved/published properly");
