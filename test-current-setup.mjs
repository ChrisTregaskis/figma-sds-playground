#!/usr/bin/env node

/**
 * Simple test to verify the basic Figma → Code workflow
 * Focus: Understanding current button setup and design token sync
 */

import { execSync } from "child_process";
import { readFileSync } from "fs";
import process from "process";

// Load environment variables
function loadEnv() {
  try {
    const envContent = readFileSync(".env.local", "utf8");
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

async function testCurrentSetup() {
  console.log("🔍 Testing Current SDS Setup\n");

  // 1. Check if we can run the token sync script
  console.log("📋 Step 1: Testing design token extraction...");
  try {
    console.log("Running: npm run script:tokens");
    const result = execSync("npm run script:tokens", {
      encoding: "utf8",
      cwd: process.cwd(),
    });
    console.log("✅ Token sync completed");
    console.log(result);
  } catch (error) {
    console.log("❌ Token sync failed:", error.message);
    console.log(
      "💡 This might be expected if FIGMA_ACCESS_TOKEN is not set properly",
    );
  }

  // 2. Check current button color in theme.css
  console.log("\n🎨 Step 2: Checking current button colors...");
  try {
    const themeContent = readFileSync("src/theme.css", "utf8");

    // Find brand/primary colors that would affect buttons
    const brandColors = themeContent
      .split("\n")
      .filter(
        (line) =>
          line.includes("--sds-color-brand") ||
          line.includes("--sds-color-background-brand"),
      )
      .slice(0, 10); // Just show first 10 for brevity

    console.log("Current brand colors in theme.css:");
    brandColors.forEach((color) => console.log(`  ${color.trim()}`));
  } catch (error) {
    console.log("❌ Could not read theme.css:", error.message);
  }

  // 3. Check if CodeConnect is working
  console.log("\n🔗 Step 3: Testing CodeConnect...");
  try {
    const result = execSync("npx figma connect list", {
      encoding: "utf8",
      cwd: process.cwd(),
    });
    console.log("✅ CodeConnect list successful:");
    console.log(result);
  } catch (error) {
    console.log("❌ CodeConnect failed:", error.message);
    console.log(
      "💡 This might be expected if FIGMA_ACCESS_TOKEN is not set properly",
    );
  }

  // 4. Check what button variants are available
  console.log("\n🔘 Step 4: Checking Button component...");
  try {
    const buttonContent = readFileSync(
      "src/ui/primitives/Button/Button.tsx",
      "utf8",
    );

    // Extract variant types
    const variantMatch = buttonContent.match(/variant\?:\s*([^;]+);/);
    if (variantMatch) {
      console.log("Available button variants:", variantMatch[1]);
    }

    // Check button CSS
    const buttonCSSContent = readFileSync(
      "src/ui/primitives/Button/button.css",
      "utf8",
    );
    console.log("\n📝 Button CSS preview (first 20 lines):");
    const cssLines = buttonCSSContent.split("\n").slice(0, 20);
    cssLines.forEach((line, index) => {
      if (line.trim()) console.log(`  ${index + 1}: ${line}`);
    });
  } catch (error) {
    console.log("❌ Could not read Button files:", error.message);
  }

  console.log("\n✅ Current setup analysis complete!");
  console.log("\n📋 Next steps for you:");
  console.log("1. Make sure FIGMA_ACCESS_TOKEN is set in .env.local");
  console.log("2. Run: npm run app:dev (to see current button)");
  console.log("3. Update primary color in Figma");
  console.log("4. Run: npm run script:tokens (to sync changes)");
  console.log("5. Refresh browser to see changes");
}

testCurrentSetup().catch(console.error);
