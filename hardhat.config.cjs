require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
const BUILD_BEAR_RPC = process.env.BUILD_BEAR_RPC || "";
const BUILD_BEAR_CHAIN_ID = Number(process.env.BUILD_BEAR_CHAIN_ID || "0");

const accounts = PRIVATE_KEY ? [PRIVATE_KEY] : [];

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {},
    buildbear: {
      url: BUILD_BEAR_RPC,
      chainId: BUILD_BEAR_CHAIN_ID,
      accounts,
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
};
