import hre from "hardhat";
const { ethers } = hre;
import readline from "readline-sync";


async function comprobarRed() {
  const network = await ethers.provider.getNetwork();
  console.log(`Conectado a la red: ${network.name} (Chain ID: ${network.chainId})`);
  
  // if (network.chainId !== 11155111) {
  //   throw new Error("Este script solo se puede ejecutar en la testnet Sepolia");
  // }
  return network;
}

async function importarWalletsDePrueba(contractAddress: string) {
  // Obtener cuentas de prueba en testnet
  const [owner, wallet1, wallet2] = await ethers.getSigners();
  const contractOwner = owner.address;
  console.log("BILLETERAS IMPORTADAS:");
  console.log(`   Propietario (Desplegador): ${owner.address}`);
  console.log(`   Billetera 1: ${wallet1.address}`);
  console.log(`   Billetera 2: ${wallet2.address}`);
  console.log("");


  // Importar contrato desplegado usando la dirección del 'deployer'
  const contract = await ethers.getContractAt("Altarians42", contractAddress, owner);
  console.log(`Direccion del Contrato: ${contractAddress}`);
  console.log("");
  return { owner, wallet1, wallet2, contract };
}

async function main() {
  console.log("ALTARIANS42 - PRUEBAS DE TRANSACCIONES Y CREACION DE BILLETERAS");
  console.log("");

  const network = await comprobarRed();
  const in_contr: string = readline.question("Ingresar la direccion del contrato desplegado: ");
  const { owner, wallet1, wallet2, contract } = await importarWalletsDePrueba(in_contr);

  // Registro de transacciones
  const transactions: any[] = [];

  // Obtener estado inicial
  console.log("ESTADO INICIAL:");
  const initialOwnerBalance = await contract.getbalanceOf(owner.address);
  const initialSupply = await contract.gettotalSupply();
  console.log(`   Saldo del Propietario: ${ethers.formatUnits(initialOwnerBalance, 18)} 42ALT`);
  console.log(`   Suministro Total: ${ethers.formatUnits(initialSupply, 18)} 42ALT`);
  console.log("");

  // ############################################################################################################

  // TRANSACCION 1: Transferencia de Propietario a Billetera1
  console.log("TRANSACCION 1: Propietario a Billetera 1");
  console.log("");

  const transferAmount1 = ethers.parseUnits("1000", 18);
  console.log(`   Cantidad: ${ethers.formatUnits(transferAmount1, 18)} 42ALT`);
  console.log(`   Desde: ${owner.address}`);
  console.log(`   Hacia: ${wallet1.address}`);

  const tx1 = await contract.transfer(wallet1.address, transferAmount1);
  const receipt1 = await tx1.wait();

  console.log(`   Hash de TX: ${receipt1?.hash}`);
  console.log(`   Bloque: ${receipt1?.blockNumber}`);
  console.log(`   Gas Utilizado: ${receipt1?.gasUsed.toString()}`);
  console.log(`   Desde: ${receipt1?.from}`);

  transactions.push({
    txNumber: 1,
    type: "transfer",
    hash: receipt1?.hash,
    from: owner.address,
    to: wallet1.address,
    amount: ethers.formatUnits(transferAmount1, 18),
    gasUsed: receipt1?.gasUsed.toString(),
    blockNumber: receipt1?.blockNumber,
  });

  const wallet1Balance = await contract.getbalanceOf(wallet1.address);
  console.log(`   Saldo de Billetera 1 Despues: ${ethers.formatUnits(wallet1Balance, 18)} 42ALT`);
  console.log("");

  // ############################################################################################################

  // TRANSACCION 2: Transferencia de Propietario a Billetera2
  console.log("TRANSACCION 2: Propietario a Billetera 2");
  console.log("");

  const transferAmount2 = ethers.parseUnits("2000", 18);
  console.log(`   Cantidad: ${ethers.formatUnits(transferAmount2, 18)} 42ALT`);
  console.log(`   Desde: ${owner.address}`);
  console.log(`   Hacia: ${wallet2.address}`);

  const tx2 = await contract.transfer(wallet2.address, transferAmount2);
  const receipt2 = await tx2.wait();

  console.log(`   Hash de TX: ${receipt2?.hash}`);
  console.log(`   Bloque: ${receipt2?.blockNumber}`);
  console.log(`   Gas Utilizado: ${receipt2?.gasUsed.toString()}`);

  transactions.push({
    txNumber: 2,
    type: "transfer",
    hash: receipt2?.hash,
    from: owner.address,
    to: wallet2.address,
    amount: ethers.formatUnits(transferAmount2, 18),
    gasUsed: receipt2?.gasUsed.toString(),
    blockNumber: receipt2?.blockNumber,
  });

  const wallet2saldo= await contract.getbalanceOf(wallet2.address);
  console.log(`   Saldo de Billetera 2 Despues: ${ethers.formatUnits(wallet2saldo, 18)} 42ALT`);
  console.log("");

    // ############################################################################################################

  // TRANSACCION 3: Aprobacion de Billetera1 a Billetera2
  console.log("TRANSACCION 3: Billetera 1 aprueba Billetera 2 para gastar tokens");
  console.log("");

  const approveAmount = ethers.parseUnits("500", 18);
  console.log(`   Cantidad Aprobada: ${ethers.formatUnits(approveAmount, 18)} 42ALT`);
  console.log(`   Propietario: ${wallet1.address}`);
  console.log(`   Gastador: ${wallet2.address}`);

  const tx3 = await contract.connect(wallet1).approve(wallet2.address, approveAmount);
  const receipt3 = await tx3.wait();

  console.log(`   Hash de TX: ${receipt3?.hash}`);
  console.log(`   Bloque: ${receipt3?.blockNumber}`);
  console.log(`   Gas Utilizado: ${receipt3?.gasUsed.toString()}`);

  transactions.push({
    txNumber: 3,
    type: "approve",
    hash: receipt3?.hash,
    owner: wallet1.address,
    spender: wallet2.address,
    amount: ethers.formatUnits(approveAmount, 18),
    gasUsed: receipt3?.gasUsed.toString(),
    blockNumber: receipt3?.blockNumber,
  });

  const allowance = await contract.getallowance(wallet1.address, wallet2.address);
  console.log(`   Permiso Otorgado: ${ethers.formatUnits(allowance, 18)} 42ALT`);
  console.log("");

  // TRANSACCION 4: TransferFrom (Billetera2 transfiere en nombre de Billetera1)
  console.log("TRANSACCION 4: TransferFrom (Billetera 2 transfiere de Billetera 1)");
  console.log("");

  const transferFromAmount = ethers.parseUnits("300", 18);
  console.log(`   Cantidad: ${ethers.formatUnits(transferFromAmount, 18)} 42ALT`);
  console.log(`   Desde: ${wallet1.address}`);
  console.log(`   Hacia: ${wallet2.address}`);
  console.log(`   Ejecutor (Gastador): ${wallet2.address}`);

  const tx4 = await contract
    .connect(wallet2)
    .transferFrom(wallet1.address, wallet2.address, transferFromAmount);
  const receipt4 = await tx4.wait();

  console.log(`   Hash de TX: ${receipt4?.hash}`);
  console.log(`   Bloque: ${receipt4?.blockNumber}`);
  console.log(`   Gas Utilizado: ${receipt4?.gasUsed.toString()}`);

  transactions.push({
    txNumber: 4,
    type: "transferFrom",
    hash: receipt4?.hash,
    from: wallet1.address,
    to: wallet2.address,
    by: wallet2.address,
    amount: ethers.formatUnits(transferFromAmount, 18),
    gasUsed: receipt4?.gasUsed.toString(),
    blockNumber: receipt4?.blockNumber,
  });

  const wallet1BalanceAfter = await contract.getbalanceOf(wallet1.address);
  const wallet2Balance = await contract.getbalanceOf(wallet2.address);

  console.log(`   Saldo de Billetera 1 Despues: ${ethers.formatUnits(wallet1BalanceAfter, 18)} 42ALT`);
  console.log(`   Saldo de Billetera 2 Despues: ${ethers.formatUnits(wallet2Balance, 18)} 42ALT`);
  console.log("");
  
  // ############################################################################################################

  // ESTADO FINAL
  console.log("ESTADO FINAL - TODAS LAS BILLETERAS");
  console.log("");

  const ownerFinalBalance = await contract.getbalanceOf(owner.address);
  const wallet1FinalBalance = await contract.getbalanceOf(wallet1.address);
  const wallet2FinalBalance = await contract.getbalanceOf(wallet2.address);

  console.log(`   Propietario: ${ethers.formatUnits(ownerFinalBalance, 18)} 42ALT`);
  console.log(`   Billetera 1: ${ethers.formatUnits(wallet1FinalBalance, 18)} 42ALT`);
  console.log(`   Billetera 2: ${ethers.formatUnits(wallet2FinalBalance, 18)} 42ALT`);

  const totalDistributed =
    ownerFinalBalance + wallet1FinalBalance + wallet2FinalBalance;
  console.log(`   Tokens Totales (Verificacion): ${ethers.formatUnits(totalDistributed, 18)} 42ALT`);
  console.log(`   Suministro Total Esperado: ${ethers.formatUnits(initialSupply, 18)} 42ALT`);
  console.log(
    `   Estado de Verificacion: ${totalDistributed === initialSupply ? "CORRECTO" : "FALLIDO"}`
  );
  console.log("");

  // RESUMEN DE TRANSACCIONES
  console.log("RESUMEN DE TRANSACCIONES");
  console.log("");

  transactions.forEach((tx) => {
    console.log(`TX ${tx.txNumber}: ${tx.type.toUpperCase()}`);
    console.log(`   Hash: ${tx.hash}`);
    console.log(`   Bloque: ${tx.blockNumber}`);
    console.log(`   Gas: ${tx.gasUsed}`);
    if (tx.from) console.log(`   Desde: ${tx.from}`);
    if (tx.to) console.log(`   Hacia: ${tx.to}`);
    if (tx.amount) console.log(`   Cantidad: ${tx.amount} 42ALT`);
    console.log("");
  });

  console.log("Las TX se han realizado");
  console.log("");

  // Guardar reporte detallado
  const report = {
    network: (await ethers.provider.getNetwork()).name,
    contractAddress: in_contr,
    timestamp: new Date().toISOString(),
    wallets: {
      owner: owner.address,
      wallet1: wallet1.address,
      wallet2: wallet2.address,
    },
    transactions: transactions,
    finalBalances: {
      owner: ethers.formatUnits(ownerFinalBalance, 18),
      wallet1: ethers.formatUnits(wallet1FinalBalance, 18),
      wallet2: ethers.formatUnits(wallet2FinalBalance, 18),
    },
    verification: {
      totalSupply: ethers.formatUnits(initialSupply, 18),
      totalDistributed: ethers.formatUnits(totalDistributed, 18),
      isValid: totalDistributed === initialSupply,
    },
  };

  console.log("Reporte de transacciones guardado.");

  return report;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
