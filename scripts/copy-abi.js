import fs from "fs";
import path from "path";

const src = path.join(process.cwd(), "artifacts", "contracts", "MedicalRecord.sol", "MedicalRecord.json");
const destDir = path.join(process.cwd(), "frontend", "src", "abi");
const dest = path.join(destDir, "MedicalRecord.json");

fs.mkdirSync(destDir, { recursive: true });

if (!fs.existsSync(src)) {
  console.error("ABI not found. Did you run `npx hardhat compile`?");
  process.exit(1);
}

fs.copyFileSync(src, dest);
console.log("ABI copied to frontend/src/abi/MedicalRecord.json");
