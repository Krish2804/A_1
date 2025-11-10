import { ethers, artifacts } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const Contract = await ethers.getContractFactory("MedicalRecord");
  const contract = await Contract.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log("MedicalRecord deployed to:", address);

  // Save address to a json file
  const outDir = path.join(process.cwd(), "deployments");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "buildbear.json"), JSON.stringify({ MedicalRecord: address }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
