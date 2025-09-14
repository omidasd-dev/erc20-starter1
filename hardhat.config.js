require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20", 
  networks: {
    localhost: {},
    sepolia: {
      url: "https://sepolia.infura.io/v3/c64668c526f2403fad89f349f6987cee", 
      accounts: ["c86fd93dd7e8516879d463e9b7d0a3b0acf06543db9288eaf846452ebb665447"],
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 20000, 
  },
};
