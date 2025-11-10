import { expect } from "chai";
import { ethers } from "hardhat";

describe("MedicalRecord", function () {
  it("allows patient to approve provider and add record", async function () {
    const [patient, provider] = await ethers.getSigners();
    const Contract = await ethers.getContractFactory("MedicalRecord");
    const c = await Contract.deploy();
    await c.waitForDeployment();

    await c.connect(patient).approveProvider(provider.address, true);
    const approved = await c.isApprovedProvider(patient.address, provider.address);
    expect(approved).to.equal(true);

    await c.connect(provider).addRecord(patient.address, "bafyCID", '{"type":"lab"}');
    const ids = await c.getRecordIdsByPatient(patient.address);
    expect(ids.length).to.equal(1);

    const rec = await c.getRecord(ids[0]);
    expect(rec.patient).to.equal(patient.address);
    expect(rec.uploader).to.equal(provider.address);
    expect(rec.cid).to.equal("bafyCID");
  });
});
