require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// Amoy and Mainnet use different signing keys by design.
// Never fall back from the Mainnet key to the Amoy/legacy PRIVATE_KEY.
const amoyPrivateKey = process.env.AMOY_PRIVATE_KEY || process.env.PRIVATE_KEY;
const mainnetPrivateKey = process.env.MAINNET_DEPLOYER_PRIVATE_KEY;

function accountsFor(key) {
  return key && /^0x[0-9a-fA-F]{64}$/.test(key) ? [key] : [];
}

const amoyAccounts = accountsFor(amoyPrivateKey);
const mainnetAccounts = accountsFor(mainnetPrivateKey);

const amoyRpcUrl =
  process.env.AMOY_RPC_URL || process.env.POLYGON_RPC_URL ||
  "https://rpc-amoy.polygon.technology/";

const polygonMainnetRpcUrl = process.env.POLYGON_MAINNET_RPC_URL;

const networks = {
  // Legacy alias retained exclusively for Amoy backward compatibility.
  polygon: { url: amoyRpcUrl, chainId: 80002, accounts: amoyAccounts },
  polygonAmoy: { url: amoyRpcUrl, chainId: 80002, accounts: amoyAccounts }
};

// Mainnet exists only with its own explicit RPC and a separate signing key.
if (polygonMainnetRpcUrl) {
  networks.polygonMainnet = {
    url: polygonMainnetRpcUrl,
    chainId: 137,
    accounts: mainnetAccounts
  };
}

module.exports = {
  solidity: "0.8.24",
  networks
};
