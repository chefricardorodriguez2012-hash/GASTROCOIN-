require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// Keep Amoy and Mainnet endpoints explicitly separate.
// The legacy "polygon" alias remains Amoy for backward compatibility.
const privateKey = process.env.PRIVATE_KEY;
const accounts =
  privateKey && /^0x[0-9a-fA-F]{64}$/.test(privateKey)
    ? [privateKey]
    : [];

const amoyRpcUrl =
  process.env.AMOY_RPC_URL || process.env.POLYGON_RPC_URL ||
  "https://rpc-amoy.polygon.technology/";

const polygonMainnetRpcUrl = process.env.POLYGON_MAINNET_RPC_URL;

const networks = {
  // Legacy alias: Amoy only. Existing deploy:amoy command remains unchanged.
  polygon: {
    url: amoyRpcUrl,
    chainId: 80002,
    accounts
  },
  polygonAmoy: {
    url: amoyRpcUrl,
    chainId: 80002,
    accounts
  }
};

// Mainnet is unavailable unless an explicit, separate RPC is configured.
// No fallback to the Amoy endpoint is permitted.
if (polygonMainnetRpcUrl) {
  networks.polygonMainnet = {
    url: polygonMainnetRpcUrl,
    chainId: 137,
    accounts
  };
}

module.exports = {
  solidity: "0.8.24",
  networks
};
