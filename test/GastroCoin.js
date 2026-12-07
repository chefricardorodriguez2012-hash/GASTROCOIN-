const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GastroCoin fixed-supply prototype", function () {
  async function deployToken() {
    const [holder, recipient] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("GastroCoin");
    const token = await Token.deploy(holder.address);
    await token.waitForDeployment();
    return { token, holder, recipient };
  }

  it("sets the expected ERC-20 metadata", async function () {
    const { token } = await deployToken();
    expect(await token.name()).to.equal("GASTROCOIN");
    expect(await token.symbol()).to.equal("GASTROCOIN");
    expect(await token.decimals()).to.equal(18);
  });

  it("mints exactly one billion tokens once to the initial holder", async function () {
    const { token, holder, recipient } = await deployToken();
    const supply = ethers.parseUnits("1000000000", 18);
    expect(await token.MAX_SUPPLY()).to.equal(supply);
    expect(await token.totalSupply()).to.equal(supply);
    expect(await token.balanceOf(holder.address)).to.equal(supply);
    expect(await token.balanceOf(recipient.address)).to.equal(0n);
  });

  it("rejects the zero address as initial holder", async function () {
    const Token = await ethers.getContractFactory("GastroCoin");
    await expect(Token.deploy(ethers.ZeroAddress)).to.be.revertedWith("Invalid initial holder");
  });

  it("supports ordinary ERC-20 transfers without changing total supply", async function () {
    const { token, holder, recipient } = await deployToken();
    const amount = ethers.parseUnits("125", 18);
    const supplyBefore = await token.totalSupply();
    await expect(token.transfer(recipient.address, amount))
      .to.emit(token, "Transfer")
      .withArgs(holder.address, recipient.address, amount);
    expect(await token.balanceOf(recipient.address)).to.equal(amount);
    expect(await token.totalSupply()).to.equal(supplyBefore);
  });
});
