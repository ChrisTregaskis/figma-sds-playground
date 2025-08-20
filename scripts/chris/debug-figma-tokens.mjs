#!/usr/bin/env node

/**
 * Debug what tokens are actually available in Figma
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
    console.log("⚠️  .env file not found");
  }
}

loadEnv();

console.log("🔍 Checking what tokens are available in your Figma file...\n");

try {
  const curlCommand = `curl -H "X-Figma-Token: ${process.env.FIGMA_ACCESS_TOKEN}" "https://api.figma.com/v1/files/${process.env.FIGMA_FILE_KEY}/variables/local"`;
  const result = execSync(curlCommand, { encoding: "utf8", timeout: 15000 });

  const data = JSON.parse(result);

  if (data.error) {
    console.log("❌ Figma API error:", data.error);
  } else {
    console.log("✅ Found variables in your Figma file:\n");

    const variables = data.meta?.variables || {};
    const sizeVariables = [];
    const colorVariables = [];

    for (const [id, variable] of Object.entries(variables)) {
      if (
        variable.name.toLowerCase().includes("radius") ||
        variable.name.toLowerCase().includes("space") ||
        variable.name.toLowerCase().includes("size")
      ) {
        sizeVariables.push({
          id,
          name: variable.name,
          values: variable.valuesByMode,
        });
      } else if (variable.resolvedType === "COLOR") {
        colorVariables.push({ id, name: variable.name });
      }
    }

    console.log(`📏 SIZE/RADIUS VARIABLES (${sizeVariables.length}):`);
    sizeVariables.forEach((v) => {
      console.log(`   - ${v.name}: ${JSON.stringify(v.values)}`);
    });

    console.log(`\n🎨 COLOR VARIABLES (${colorVariables.length}):`);
    console.log("   (showing first 5...)");
    colorVariables.slice(0, 5).forEach((v) => {
      console.log(`   - ${v.name}`);
    });

    // Look specifically for radius-200
    const radius200 = sizeVariables.find(
      (v) => v.name.includes("200") && v.name.toLowerCase().includes("radius"),
    );

    if (radius200) {
      console.log(`\n🎯 FOUND RADIUS 200:`);
      console.log(`   Name: ${radius200.name}`);
      console.log(`   Values: ${JSON.stringify(radius200.values)}`);
      console.log(`   Expected to be 55 if your change worked!`);
    } else {
      console.log(`\n❌ Could not find Radius 200 variable`);
    }
  }
} catch (error) {
  console.log("❌ API call failed:", error.message);
}

console.log(
  "\n💡 If radius 200 shows old value, the Figma change might not have saved properly.",
);
