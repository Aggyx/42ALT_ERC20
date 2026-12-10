import { expect } from "chai";
import hre from "hardhat";
const { ethers } = hre;

describe("Altarians42", function () {
  let altarians42: any;
  let owner: any;
  let addr1: any;
  let addr2: any;

  // WRAPPER
  beforeEach(async function () {
    // Obtener cuentas de prueba
    [owner, addr1, addr2] = await ethers.getSigners();

    // Desplegar contrato
    const Altarians42 = await ethers.getContractFactory("Altarians42");
    altarians42 = await Altarians42.deploy();
    await altarians42.waitForDeployment();
  });

  // COMPROBAR DESPLIEGUE DEL CONTRATO
  describe("Despliegue", function () {
    it("Debe establecer nombre correcto", async function () {
      expect(await altarians42.getname()).to.equal("42Altarians");
    });

    it("Debe establecer simbolo correcto", async function () {
      expect(await altarians42.getsymbol()).to.equal("42ALT");
    });

    it("Debe establecer decimales correcto", async function () {
      expect(await altarians42.getdecimals()).to.equal(18);
    });

    it("Debe establecer suministro total", async function () {
      const supply = await altarians42.gettotalSupply();
      // 42 mil millones de tokens con 18 decimales
      expect(supply).to.equal(ethers.parseUnits("42000000000", 18));
    });

    it("Debe asignar todos los tokens iniciales al propietario", async function () {
      const ownerBalance = await altarians42.getbalanceOf(owner.address);
      const totalSupply = await altarians42.gettotalSupply();
      expect(ownerBalance).to.equal(totalSupply);
    });

    it("Debe establecer propietario correctamente", async function () {
      expect(await altarians42.owner()).to.equal(owner.address);
    });
  });

  // COMPROBAR TRANSFERENCIAS
  describe("Transferencias", function () {
    it("Debe transferir tokens entre cuentas", async function () {
      const initialBalance = await altarians42.getbalanceOf(owner.address);
      const transferAmount = 100n;

      // Transferir
      await altarians42.transfer(addr1.address, transferAmount);

      // Verificar saldos
      const addr1Balance = await altarians42.getbalanceOf(addr1.address);
      const ownerBalance = await altarians42.getbalanceOf(owner.address);

      expect(addr1Balance).to.equal(transferAmount);
      expect(ownerBalance).to.equal(initialBalance - transferAmount);
    });

    it("Debe emitir evento Transfer en transferencia", async function () {
      const transferAmount = 500;

      await expect(
        altarians42.transfer(addr1.address, transferAmount)
      )
        .to.emit(altarians42, "Transfer")
        .withArgs(owner.address, addr1.address, transferAmount);
    });

    it("Debe fallar si el remitente no tiene saldo suficiente", async function () {
      const initialBalance = await altarians42.getbalanceOf(addr1.address);
      const transferAmount = initialBalance + 1n;

      await expect(
        altarians42.connect(addr1).transfer(addr2.address, transferAmount)
      ).to.be.revertedWith("Insufficient balance");
    });

    it("Debe fallar si transfiere a direccion cero", async function () {
      const transferAmount = 100;

      await expect(
        altarians42.transfer("0x0000000000000000000000000000000000000000", transferAmount)
      ).to.be.revertedWith("To address is 0");
    });
  });

  // COMPROBAR APROBACION Y PERMISO
  describe("Aprobacion y Permiso", function () {
    it("Debe aprobar tokens para gastar", async function () {
      const approveAmount = 1000;

      await altarians42.approve(addr1.address, approveAmount);

      const allowance = await altarians42.getallowance(owner.address, addr1.address);
      expect(allowance).to.equal(approveAmount);
    });

    it("Debe emitir evento Approval", async function () {
      const approveAmount = 1000;

      await expect(altarians42.approve(addr1.address, approveAmount))
        .to.emit(altarians42, "Approval")
        .withArgs(owner.address, addr1.address, approveAmount);
    });

    it("Debe fallar si aprueba a direccion cero", async function () {
      const approveAmount = 1000;

      await expect(
        altarians42.approve("0x0000000000000000000000000000000000000000", approveAmount)
      ).to.be.revertedWith("Spender address is 0");
    });

    it("Debe fallar si cantidad de aprobacion es 0", async function () {
      await expect(
        altarians42.approve(addr1.address, 0)
      ).to.be.revertedWith("Value is 0");
    });
  });

  // COMPROBAR TRANSFERENCIAS DESDE OTRO CUENTA (TRANSFERFROM)
  describe("TransferFrom", function () {
    beforeEach(async function () {
      // Dar a addr1 algunos tokens
      await altarians42.transfer(addr1.address, 1000);

      // addr1 aprueba que addr2 gaste sus tokens
      await altarians42.connect(addr1).approve(addr2.address, 500);
    });

    it("Debe transferir tokens en nombre del propietario", async function () {
      const transferAmount = 250n;

      const addr1BalanceBefore = await altarians42.getbalanceOf(addr1.address);
      const addr2BalanceBefore = await altarians42.getbalanceOf(addr2.address);

      // addr2 transfiere en nombre de addr1
      await altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, transferAmount);

      const addr1BalanceAfter = await altarians42.getbalanceOf(addr1.address);
      const addr2BalanceAfter = await altarians42.getbalanceOf(addr2.address);

      expect(addr1BalanceAfter).to.equal(addr1BalanceBefore - transferAmount);
      expect(addr2BalanceAfter).to.equal(addr2BalanceBefore + transferAmount);
    });

    it("Debe emitir evento Transfer en transferFrom", async function () {
      const transferAmount = 250;

      await expect(
        altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, transferAmount)
      )
        .to.emit(altarians42, "Transfer")
        .withArgs(addr1.address, addr2.address, transferAmount);
    });

    it("Debe fallar si permiso es insuficiente", async function () {
      const transferAmount = 501; // Mas que lo aprobado (500)

      await expect(
        altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, transferAmount)
      ).to.be.revertedWith("Insufficient allowance");
    });

    it("Debe fallar si saldo del remitente es insuficiente", async function () {
      const transferAmount = 1001; // Mas de lo que addr1 tiene (1000)

      await expect(
        altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, transferAmount)
      ).to.be.revertedWith("Insufficient balance");
    });

    it("Debe fallar si cantidad de transferencia es 0", async function () {
      await expect(
        altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, 0)
      ).to.be.revertedWith("Value is 0");
    });

    it("Debe disminuir permiso despues de transferFrom", async function () {
      const transferAmount = 250;

      await altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, transferAmount);

      const remainingAllowance = await altarians42.getallowance(addr1.address, addr2.address);
      expect(remainingAllowance).to.equal(500 - transferAmount);
    });
  });


  // COMPROBAR SALDO Y SUMINISTRO INICIAL
  describe("Saldo y Suministro", function () {
    it("Debe retornar saldo correcto", async function () {
      const balance = await altarians42.getbalanceOf(owner.address);
      expect(balance).to.equal(ethers.parseUnits("42000000000", 18));
    });

    it("Debe retornar 0 para direccion desconocida", async function () {
      const balance = await altarians42.getbalanceOf(addr1.address);
      expect(balance).to.equal(0);
    });

    it("Debe retornar suministro total correcto", async function () {
      const supply = await altarians42.gettotalSupply();
      expect(supply).to.equal(ethers.parseUnits("42000000000", 18));
    });

    it("Debe fallar al obtener saldo de direccion cero", async function () {
      await expect(
        altarians42.getbalanceOf("0x0000000000000000000000000000000000000000")
      ).to.be.revertedWith("Owner address is 0");
    });
  });

  // ESCENARIO de TRANSFER-FROM y allowance
  describe("Escenarios Complejos", function () {

    it("Debe manejar multiples transferencias correctamente", async function () {
      const amount1 = 100;
      const amount2 = 200;
      const amount3 = 50;

      // Propietario transfiere a addr1
      await altarians42.transfer(addr1.address, amount1);
      // Propietario transfiere a addr2
      await altarians42.transfer(addr2.address, amount2);
      // addr1 transfiere a addr2
      await altarians42.connect(addr1).transfer(addr2.address, amount3);

      const addr1Balance = await altarians42.getbalanceOf(addr1.address);
      const addr2Balance = await altarians42.getbalanceOf(addr2.address);

      expect(addr1Balance).to.equal(amount1 - amount3);
      expect(addr2Balance).to.equal(amount2 + amount3);
    });

    it("Debe manejar aprobacion -> transferFrom -> aprobacion nuevamente", async function () {
      // addr1 obtiene algunos tokens
      await altarians42.transfer(addr1.address, 1000);

      // addr1 aprueba que addr2 gaste 500
      await altarians42.connect(addr1).approve(addr2.address, 500);
      let allowance = await altarians42.getallowance(addr1.address, addr2.address);
      expect(allowance).to.equal(500);

      // addr2 gasta 300
      await altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, 300);
      allowance = await altarians42.getallowance(addr1.address, addr2.address);
      expect(allowance).to.equal(200);

      // addr1 cambia aprobacion a 400
      await altarians42.connect(addr1).approve(addr2.address, 400);
      allowance = await altarians42.getallowance(addr1.address, addr2.address);
      expect(allowance).to.equal(400);

      // addr2 ahora puede gastar 400 mas
      await altarians42.connect(addr2).transferFrom(addr1.address, addr2.address, 400);
      const addr2Balance = await altarians42.getbalanceOf(addr2.address);
      expect(addr2Balance).to.equal(700);
    });
  });
});
