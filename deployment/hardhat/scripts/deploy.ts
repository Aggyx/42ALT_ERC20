import hre from "hardhat";
const { ethers } = hre;

async function main() {
  console.log("DESPLIEGUE DE TOKEN ALTARIANS42");
  // Comprobar que se estamos usando la red correcta
  const network = await ethers.provider.getNetwork();
  console.log(`Red: ${network.name} (Chain ID: ${network.chainId})`);

  // Sacar las cuentas de prueba (signers) suministradas por Hardhat.config.js
  const [owner, wallet1, wallet2] = await ethers.getSigners(); // usa accounts si definido ! --network Sepolia
  const deployerAddress = await owner.getAddress();
  const wallet1Address = await wallet1.getAddress();
  const wallet2Address = await wallet2.getAddress();
  const balance = await ethers.provider.getBalance(deployerAddress);
  const balanceWallet1 = await ethers.provider.getBalance(wallet1Address);
  const balanceWallet2 = await ethers.provider.getBalance(wallet2Address);

  console.log(`Cuenta del que despliega : ${deployerAddress} Saldo: ${ethers.formatEther(balance)} ETH`);
  console.log(`   Billetera 1 Victor: ${wallet1Address} Saldo: ${ethers.formatEther(balanceWallet1)} ETH`);
  console.log(`   Billetera 2 Luis: ${wallet2Address} Saldo: ${ethers.formatEther(balanceWallet2)} ETH`);

  // Desplegar contrato
  console.log("Desplegando token Altarians42...");
  const Altarians42 = await ethers.getContractFactory("Altarians42", deployerAddress);
  const altarians42 = await Altarians42.deploy();
  await altarians42.waitForDeployment();

  const deploymentTransaction = altarians42.deploymentTransaction();
  if (!deploymentTransaction) {
    throw new Error("No se pudo obtener la transaccion de despliegue.");
  }

  const deploymentReceipt = await deploymentTransaction.wait();
  if (!deploymentReceipt) {
    throw new Error("El despliegue no produjo un recibo de transaccion.");
  }

  const contractAddress = await altarians42.getAddress();

  console.log("\nDESPLIEGUE EXITOSO");

  // Mostrar detalles del despliegue
  console.log("DETALLES DEL DESPLIEGUE:");
  console.log(`   Direccion del Contrato: ${contractAddress}`);
  console.log(`   Hash de TX: ${deploymentReceipt.hash}`);
  console.log(`   Numero de Bloque: ${deploymentReceipt.blockNumber}`);
  console.log(`   Gas Utilizado: ${deploymentReceipt.gasUsed.toString()}`);
  console.log(`   Desde: ${deploymentReceipt.from}`);

  // Obtener detalles del contrato
  const name = await altarians42.getname();
  const symbol = await altarians42.getsymbol();
  const decimals = await altarians42.getdecimals();
  const totalSupply = await altarians42.gettotalSupply();
  const owner = await altarians42.owner();
  const ownerBalance = await altarians42.getbalanceOf(owner);

  console.log("\nINFORMACION DEL TOKEN:");
  console.log(`   Nombre: ${name}`);
  console.log(`   Simbolo: ${symbol}`);
  console.log(`   Decimales: ${decimals}`);
  console.log(`   Suministro Total: ${totalSupply.toString()} (unidades minimas)`);
  console.log(`   Suministro Total: ${ethers.formatUnits(totalSupply, decimals)} ${symbol}`);
  console.log(`   Propietario: ${owner}`);
  console.log(`   Saldo del Propietario: ${ethers.formatUnits(ownerBalance, decimals)} ${symbol}`);

  console.log("TOKEN LISTO PARA USAR");

  // Guardar informacion de despliegue
  const deploymentInfo = {
    network: network.name,
    chainId: network.chainId,
    contractAddress: contractAddress,
    deploymentHash: deploymentReceipt.hash,
    blockNumber: deploymentReceipt.blockNumber,
    gasUsed: deploymentReceipt.gasUsed.toString(),
    deployer: deployerAddress,
    timestamp: new Date().toISOString(),
    tokenDetails: {
      name: name,
      symbol: symbol,
      decimals: decimals,
      totalSupply: totalSupply.toString(),
      owner: owner,
      ownerBalance: ownerBalance.toString(),
    },
  };
  console.log("\nINFORMACION DE DESPLIEGUE GUARDADA");
  return deploymentInfo;
}

  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
