// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

/// @title MedicalRecord — Minimal on-chain registry storing IPFS CIDs for patient records
/// @notice Stores metadata & permissions on-chain; stores actual files off-chain (IPFS)
contract MedicalRecord is Ownable {
    struct Record {
        uint256 id;
        address patient;
        address uploader;
        string cid;     // IPFS CID (e.g., bafy...)
        string meta;    // free-form JSON string with labels/type/etc
        uint256 time;   // block timestamp when added
    }

    /// 🧩 Fix: Pass msg.sender to the base constructor (required in OZ v5)
    constructor() Ownable(msg.sender) {}

    /// patient => provider => approved
    mapping(address => mapping(address => bool)) public isApprovedProvider;

    /// record id => record
    mapping(uint256 => Record) private records;

    /// patient => record ids
    mapping(address => uint256[]) private patientRecords;

    uint256 private nextId = 1;

    event ProviderApproved(address indexed patient, address indexed provider, bool approved);
    event RecordAdded(uint256 indexed id, address indexed patient, address indexed uploader, string cid, string meta);

    modifier onlyPatientOrApproved(address patient) {
        require(msg.sender == patient || isApprovedProvider[patient][msg.sender], "Not authorized");
        _;
    }

    /// @notice Patients grant or revoke provider access
    function approveProvider(address provider, bool approved) external {
        isApprovedProvider[msg.sender][provider] = approved;
        emit ProviderApproved(msg.sender, provider, approved);
    }

    /// @notice Add a record for a patient (by patient or an approved provider)
    function addRecord(address patient, string calldata cid, string calldata meta)
        external
        onlyPatientOrApproved(patient)
    {
        uint256 id = nextId++;
        records[id] = Record({
            id: id,
            patient: patient,
            uploader: msg.sender,
            cid: cid,
            meta: meta,
            time: block.timestamp
        });
        patientRecords[patient].push(id);
        emit RecordAdded(id, patient, msg.sender, cid, meta);
    }

    function getRecord(uint256 id) external view returns (Record memory) {
        return records[id];
    }

    function getRecordIdsByPatient(address patient) external view returns (uint256[] memory) {
        return patientRecords[patient];
    }
}
