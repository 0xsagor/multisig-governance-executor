const { ethers } = require("hardhat");

async function main() {
  const [deployer, addr1, addr2] = await ethers.getSigners();
  const owners = [deployer.address, addr1.address, addr2.address];
  const threshold = 2; // 2-of-3 multisig

  console.log("Deploying MultiSigWallet with owners:", owners);

  const MultiSig = await ethers.getContractFactory("MultiSigWallet");
  const multisig = await MultiSig.deploy(owners, threshold);

  await multisig.waitForDeployment();

  console.log("MultiSigWallet deployed to:", await multisig.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
