#!/usr/bin/env node

/**
 * Test script to verify MCP server connection and Figma integration
 * Run this after setting up your .env file
 */

import { execSync } from "child_process";
import { readFileSync } from "fs";
import process from "process";

// Load environment variables from .env.local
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
    console.log("⚠️  .env.local file not found or readable");
  }
}

loadEnv();

class MCPTester {
  constructor() {
    this.ws = null;
    this.messageId = 1;
  }

  async testMCPConnection() {
    console.log("🔄 Testing MCP Server Connection...");

    try {
      // Check if something is listening on port 9000
      const lsofResult = execSync("lsof -i :9000", { encoding: "utf8" });
      if (lsofResult.includes("LISTEN")) {
        console.log("✅ Something is listening on port 9000");
        console.log("Port details:", lsofResult.trim());
      }
    } catch (error) {
      console.log("❌ Nothing listening on port 9000");
      await this.troubleshootMCP();
    }
  }

  // WebSocket methods removed for now - we'll add them back with proper dependencies later

  async troubleshootMCP() {
    console.log("\n🔧 MCP Troubleshooting Guide:");
    console.log(
      '1. Check Figma preferences: File > Preferences > "Enable local MCP server"',
    );
    console.log("2. Make sure you're in Dev Mode in Figma");
    console.log("3. Try restarting Figma");
    console.log("4. Check if port 9000 is blocked by firewall");

    console.log("\n🔍 Port 9000 status check...");
    try {
      const lsofResult = execSync("lsof -i :9000", { encoding: "utf8" });
      console.log("Port 9000 usage:", lsofResult);
    } catch (error) {
      console.log("No processes found on port 9000 or lsof command failed");
    }
  }

  async testFigmaAPI() {
    console.log("\n🔄 Testing Figma API Connection...");

    const token = process.env.FIGMA_ACCESS_TOKEN;
    const fileKey = process.env.FIGMA_FILE_KEY;

    if (!token || token === "your_actual_token_here") {
      console.log("❌ FIGMA_ACCESS_TOKEN not set properly in .env file");
      console.log(
        "💡 Get token from: https://www.figma.com/developers/api#authentication",
      );
      return;
    }

    if (!fileKey) {
      console.log("❌ FIGMA_FILE_KEY not set in .env file");
      return;
    }

    try {
      // Use curl to test Figma API since we don't have fetch
      const curlCommand = `curl -H "X-Figma-Token: ${token}" "https://api.figma.com/v1/files/${fileKey}"`;
      const result = execSync(curlCommand, {
        encoding: "utf8",
        timeout: 10000,
      });

      const data = JSON.parse(result);
      if (data.name) {
        console.log("✅ Figma API connection successful");
        console.log(`📄 File name: ${data.name}`);
        console.log(`🕒 Last modified: ${data.lastModified}`);
      } else {
        console.log("❌ Figma API request failed");
        console.log("Response:", result);
      }
    } catch (error) {
      console.log("❌ Figma API error:", error.message);
      console.log(
        "💡 Make sure your FIGMA_ACCESS_TOKEN is set correctly in .env.local",
      );
    }
  }

  async testCodeConnect() {
    console.log("\n🔄 Testing Code Connect Setup...");

    try {
      // Check if figma command is available
      const result = execSync("npx figma --version", { encoding: "utf8" });
      console.log("✅ Figma CLI available:", result.trim());

      // Test publishing (dry run)
      console.log("🧪 Testing Code Connect publish (dry run)...");
      const publishResult = execSync("npx figma connect publish --dry-run", {
        encoding: "utf8",
        cwd: process.cwd(),
      });
      console.log("✅ Code Connect dry run successful");
      console.log(publishResult);
    } catch (error) {
      console.log("❌ Code Connect test failed:", error.message);
      console.log("💡 Make sure you have @figma/code-connect installed");
    }
  }

  async runAllTests() {
    console.log("🚀 Starting SDS + MCP + Code Connect Test Suite\n");

    await this.testMCPConnection();
    await this.testFigmaAPI();
    await this.testCodeConnect();

    console.log("\n✅ Test suite completed!");

    if (this.ws) {
      this.ws.close();
    }
  }
}

// Run the tests
const tester = new MCPTester();
tester.runAllTests().catch(console.error);
