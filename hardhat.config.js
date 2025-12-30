require("@nomicfoundation/hardhat-ethers");
require('@parity/hardhat-polkadot');
require("hardhat-exposed");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    solidity: "0.8.28",
    resolc: {
        compilerSource: 'npm',
    },
    networks: {
        geth: {
            url: "http://127.0.0.1:8646"
        },
        hardhat: {

            polkadot: {
                target: "evm"
            },
            nodeConfig: {
                nodeBinaryPath: './bin/dev-node',
                dev: true,
                rpcPort: 8000
            },
            adapterConfig: {
                adapterBinaryPath: './bin/eth-rpc',
                dev: true,
            },
        },
    }
};
