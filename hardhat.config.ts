import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "hardhat-deploy";
import dotenv from "dotenv";

dotenv.config();

const accounts = process.env.MNEMONIC ? { mnemonic: process.env.MNEMONIC } : undefined;

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    bnb: {
      url: process.env.BSC_NODE_URL || "",
      chainId: 56,
      accounts,
    },
  },
  namedAccounts: {
    deployer: {
      default: 0,
    },
  },
};

export default config;
