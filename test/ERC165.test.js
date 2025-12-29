const { expect } = require("chai");
const { ethers } = require("hardhat");

const DUMMY_ID = '0xdeadbeef';

describe("ERC165", function () {
  before(async function () {
    this.target = await ethers.deployContract("ERC165MaliciousData")
    this.checker = await ethers.deployContract("$ERC165Checker");
  });
  it("should return true with a staticcall", async function () {
    let address = await this.target.getAddress();
    expect(await this.checker.$supportsERC165InterfaceUnchecked(address, DUMMY_ID)).to.be.true;
  });
  it("should return true with a regular call", async function () {
    expect(await this.target.supportsInterface(DUMMY_ID)).to.be.true;
  });
});
