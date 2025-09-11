require('@nomicfoundation/hardhat-toolbox');
require('dotenv').config();

const { ALCHEMY_API_URL, PRIVATE_KEY } = process.env;

module.exports = {
  solidity: "0.8.19",
  networks: {
    localhost: {},
    // شبکه تست — بعدا مقادیر ALCHEMY_API_URL و PRIVATE_KEY را در فایل .env می‌گذاریم
    goerli: {
      url: ALCHEMY_API_URL || "",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    }
  }
};
