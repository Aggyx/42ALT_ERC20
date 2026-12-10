# ERC20 Token — Altarians42

> A Hardhat project recreating an ERC-20 token for the Altarians of 42 pedagogical commerce. The token may support inter-campus transactions and facilitate value exchange within the community.

## Overview

Smart-contract programming recreating the ERC20 token used in the Ethereum blockchain for recreating the Altarians of 42 pedagogical commerce. [Available at Aggyx](https://github.com/Aggyx/ERC20-token)

This could allow inter-campus transactions and facilitate the exchange of value within the community.

The project uses Hardhat for compiling, testing, and deploying the Solidity contract, and includes documentation for the ERC-20 implementation.

## Table of contents

- [Requirements](#requirements)
- [How to run](#how-to-run)
- [Deployment results](#deployment-results)
- [Returned file structure](#returned-file-structure)
- [Objective of each file](#objective-of-each-file)
- [Test coverage](#altarian42testts)
- [Deployment script](#deploysepolia-ts)
- [Transaction test script](#test-transactions-sepolia-ts)
- [Documentation](#documentation)

---

## Requirements

| Requirement | Details |
| --- | --- |
| Node.js | Version 22 or later |
| npm | Included with Node.js |
| Sepolia RPC URL | Required for testnet deployment |
| Wallet private key | Required for testnet deployment |

## How to run

The npm project is in `deployment/`. npm does not have a separate virtual environment like Python's `venv`; installing dependencies with npm installs them locally in `deployment/node_modules`, without installing project packages globally.

The `deployment/.nvmrc` file also lets [nvm](https://github.com/nvm-sh/nvm) select Node.js 22 for this project only.

### Install and test

```bash
cd Tokenizer/deployment

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# Restart config
source ~/.zshrc
# ensure
nvm install 22
nvm use 22
node --version
npm --version
npm install --package-lock-only --ignore-scripts # generar .lock de packages
```

```bash
cd deployment

# If nvm is installed, select the project Node.js version.
nvm use

# Install the exact dependency tree recorded in package-lock.json.
npm ci

#Solo si no reconoce npm, usar binaries installed locally in this repository (after npm ci).
export PATH="$PWD/node_modules/.bin:$PATH"

# Compile the contract.
npm run compilar

# Run the Hardhat tests.
npm test
```

If nvm is not installed, use any Node.js 22+ installation and run the same commands from `deployment/`.

> The project-local `node_modules` directory is used by npm and by the `npx` commands below. No global package installation is required.

### Run a local Hardhat node

Open a second terminal:

```bash
cd deployment
npm run node
```

### Configure and run Sepolia scripts

Configure environment variables first:

```bash
cd deployment
cp .env.example .env
# Edit .env with your own values.
# Never commit .env or private keys.
```

Then run the Sepolia scripts:

```bash
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/deploySepolia.ts --network sepolia
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/test-transactions.ts --network sepolia
```

---

## Deployment results

### Deploy the contract

```bash
npm run deploy:sepolia
```

```text
deployment@1.0.0 deploy:sepolia
> hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/deploy.ts --network sepolia

DESPLIEGUE DE TOKEN ALTARIANS42
Cuenta del que despliega : 0x40651B56F79D9D97033349228d178e10bbF9EAF8
Saldo: 0.1 ETH
Red: sepolia (Chain ID: 11155111)
Desplegando token Altarians42...

DESPLIEGUE EXITOSO
DETALLES DEL DESPLIEGUE:
   Direccion del Contrato: 0x9B6de8C161B07cCad1B9A047E2295a05955b6b67
   Hash de TX: 0x89f4c99cee3aa865bb3cbed0472e8af5346fe3158d6246b693a0ce3288317b64
   Numero de Bloque: 12303043
   Gas Utilizado: 4874416
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8

INFORMACION DEL TOKEN:
   Nombre: 42Altarians
   Simbolo: 42ALT
   Decimales: 18
   Suministro Total: 42000000000000000000000000000 (unidades minimas)
   Suministro Total: 42000000000.0 42ALT
   Propietario: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Saldo del Propietario: 42000000000.0 42ALT

TOKEN LISTO PARA USAR
Informacion de despliegue devuelta.
```

For more deployment details, see [documentation/deploy.md](documentation/deploy.md).

### Test token transactions

```bash
npm run test-tx:sepolia
```

```text
deployment@1.0.0 test-tx:sepolia
> hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/test-transactions.ts --network sepolia

ALTARIANS42 - PRUEBAS DE TRANSACCIONES Y CREACION DE BILLETERAS

Conectado a la red: sepolia (Chain ID: 11155111)
Ingresar la direccion del contrato desplegado: 0x9B6de8C161B07cCad1B9A047E2295a05955b6b67
BILLETERAS IMPORTADAS:
   Propietario (Desplegador): 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Billetera 1: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Billetera 2: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a

Direccion del Contrato: 0x9B6de8C161B07cCad1B9A047E2295a05955b6b67

ESTADO INICIAL:
   Saldo del Propietario: 42000000000.0 42ALT
   Suministro Total: 42000000000.0 42ALT

TRANSACCION 1: Propietario a Billetera 1

   Cantidad: 1000.0 42ALT
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Hacia: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Hash de TX: 0x0106b73e7a98d82dea829796aee158fff760b4133629a0e56243589ecc6d7062
   Bloque: 12308523
   Gas Utilizado: 140823
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Saldo de Billetera 1 Despues: 1000.0 42ALT

TRANSACCION 2: Propietario a Billetera 2

   Cantidad: 2000.0 42ALT
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Hacia: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Hash de TX: 0xa5d0a89b36cf42fb33858aff031196ab1fdae3c94c5fffa6e2e980d2abef36e7
   Bloque: 12308524
   Gas Utilizado: 140823
   Saldo de Billetera 2 Despues: 2000.0 42ALT

TRANSACCION 3: Billetera 1 aprueba Billetera 2 para gastar tokens

   Cantidad Aprobada: 500.0 42ALT
   Propietario: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Gastador: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Hash de TX: 0x9b5985d859d2747f8ef5d5f01f56821765236557f90dc08b7105989ceadb26cd
   Bloque: 12308525
   Gas Utilizado: 128176
   Permiso Otorgado: 500.0 42ALT

TRANSACCION 4: TransferFrom (Billetera 2 transfiere de Billetera 1)

   Cantidad: 300.0 42ALT
   Desde: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Hacia: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Ejecutor (Gastador): 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Hash de TX: 0xbe24f085d75aa5a07fcea58f02d302e67ebcf698ba79c4e2aa8e3b1466f0a75e
   Bloque: 12308526
   Gas Utilizado: 56192
   Saldo de Billetera 1 Despues: 700.0 42ALT
   Saldo de Billetera 2 Despues: 2300.0 42ALT

ESTADO FINAL - TODAS LAS BILLETERAS

   Propietario: 41999997000.0 42ALT
   Billetera 1: 700.0 42ALT
   Billetera 2: 2300.0 42ALT
   Tokens Totales (Verificacion): 42000000000.0 42ALT
   Suministro Total Esperado: 42000000000.0 42ALT
   Estado de Verificacion: CORRECTO

RESUMEN DE TRANSACCIONES

TX 1: TRANSFER
   Hash: 0x0106b73e7a98d82dea829796aee158fff760b4133629a0e56243589ecc6d7062
   Bloque: 12308523
   Gas: 140823
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Hacia: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Cantidad: 1000.0 42ALT

TX 2: TRANSFER
   Hash: 0xa5d0a89b36cf42fb33858aff031196ab1fdae3c94c5fffa6e2e980d2abef36e7
   Bloque: 12308524
   Gas: 140823
   Desde: 0x40651B56F79D9D97033349228d178e10bbF9EAF8
   Hacia: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Cantidad: 2000.0 42ALT

TX 3: APPROVE
   Hash: 0x9b5985d859d2747f8ef5d5f01f56821765236557f90dc08b7105989ceadb26cd
   Bloque: 12308525
   Gas: 128176
   Cantidad: 500.0 42ALT

TX 4: TRANSFERFROM
   Hash: 0xbe24f085d75aa5a07fcea58f02d302e67ebcf698ba79c4e2aa8e3b1466f0a75e
   Bloque: 12308526
   Gas: 56192
   Desde: 0x9725345cfCBb199c8b186c0D97F54369eC02afD5
   Hacia: 0x739fe9A01B3Fc4a21cA9fd3BB25713Bb33d0c96a
   Cantidad: 300.0 42ALT

Las TX se han realizado
0x0A80E5a58B1D12ca313a159a878832b198d7242d
```

---

## Returned file structure

```text
.
├── code/
│   └── Altarians42.sol
├── deployment/
│   ├── .env.example
│   ├── .nvmrc
│   ├── package.json
│   └── hardhat/
│       ├── contracts/
│       │   └── Altarians42.sol
│       ├── hardhat.config.cjs
│       ├── scripts/
│       │   ├── deploy.ts
│       │   ├── test-transactions.ts
│       │   └── WalletCreator.ts
│       ├── test/
│       │   └── Altarians42.test.ts
│       └── tsconfig.json
└── documentation/
    ├── ERC20.md
    ├── ERC20coding.md
    ├── deploy.md
    ├── hardhat-default-ReadMe.md
    └── solidity-memory&modifiers.md
```

> Generated directories such as `deployment/node_modules`, Hardhat artifacts, cache, and compilation output are intentionally omitted from the returned structure because they are ignored and can be recreated with `npm ci` and the build commands.

---

## Objective of each file

### Contract source

| File | Purpose |
| --- | --- |
| `code/Altarians42.sol` | Standalone copy of the token contract source. |
| `deployment/hardhat/contracts/Altarians42.sol` | Contract source tested by the Hardhat project. |

### Deployment project

| File | Purpose |
| --- | --- |
| `deployment/package.json` | npm metadata, dependency versions, and commands for compiling, testing, running a node, and deployment. |
| `deployment/.nvmrc` | Requests Node.js 22 when using nvm in this project. |
| `deployment/.env.example` | Names and examples for RPC, wallet, and verification variables; contains no real credentials. |
| `deployment/hardhat/hardhat.config.cjs` | Hardhat Solidity compiler settings and the Sepolia network configuration. |
| `deployment/hardhat/tsconfig.json` | TypeScript compiler settings for Hardhat scripts and tests. |
| `deployment/hardhat/scripts/deploy.ts` | Deploys `Altarians42` to a selected network. |
| `deployment/hardhat/scripts/test-transactions.ts` | Exercises token transactions against a running selected network. |
| `deployment/hardhat/test/Altarians42.test.ts` | Automated contract behavior tests. |

### Documentation

| File | Purpose |
| --- | --- |
| `documentation/ERC20.md` | ERC-20 concepts and token behavior. |
| `documentation/ERC20coding.md` | Coding notes for the ERC-20 implementation. |
| `documentation/deploy.md` | Testnet setup, deployment, verification, and troubleshooting instructions. |
| `documentation/hardhat-default-ReadMe.md` | Hardhat-related reference notes. |
| `documentation/solidity-memory&modifiers.md` | Solidity memory and modifier concepts. |

---

## Altarian42.test.ts

This file ensures unit tests for the contract properties and behaviors on the Hardhat environment with a new fresh contract each time.

It covers:

- `name`
- `symbol`
- `decimals`
- `total supply`
- `initial owner balance`
- `propietario`
- `transfer`
- `Transfer` event
- insufficient balance
- zero address
- `approve`
- `Approval` event
- `transferFrom`
- insufficient allowance
- allowance decrease
- multiple transfers
- approval changes

---

## deploySepolia.ts

This script is used to deploy the `Altarians42` contract to a network.

> It should not be run every time you want to test transfers. Save the address it produces and reuse it.

It checks:

- The network
- The account
- Contract deployment
- Wait for confirmation
- Print the address
- Check the initial state

---

## test-transactions-sepolia.ts

This script is used to test token transfers on a running Sepolia network.

It should be run after deploying the `Altarians42` contract and using its address.

It checks:

- Transfers between accounts
- Approval and allowance
- `transferFrom` functionality
- Event emissions
- Edge cases such as insufficient balance and zero address
