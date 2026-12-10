require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const config = {
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      chainId: 11155111, // Sepolia chain ID
      accounts: process.env.SEPOLIA_PRIVATE_KEY_DEPLOYER
        ? [
            process.env.SEPOLIA_PRIVATE_KEY_DEPLOYER,
            process.env.SEPOLIA_PRIVATE_KEY_USER1,
            process.env.SEPOLIA_PRIVATE_KEY_USER2,
          ].filter(Boolean)
        : [],
    },
  },
  verify:{
    etherscan: {
      apiKey: {
        sepolia: process.env.ETHERSCAN_API_KEY || ""
      }
    },
  },
};

module.exports = config;
