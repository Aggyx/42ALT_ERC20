# Deployment Guide

> A practical guide for deploying the **Altarians42** ERC-20 token to the Sepolia testnet.

## Table of contents

- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Deployment commands](#deployment-commands)
- [Verification on Etherscan](#verification-on-etherscan)
- [Testing on Sepolia](#testing-on-sepolia)
- [Deployment information to document](#deployment-information-to-document)
- [Complete workflow](#complete-workflow)
- [Important links](#important-links)
- [Troubleshooting](#troubleshooting)
- [Next steps](#next-steps)

---

## Prerequisites

Before starting, prepare the following accounts and resources.

| Requirement | Purpose | Where to get it |
| --- | --- | --- |
| MetaMask wallet | Holds the account that will deploy and test the contract | Install the MetaMask browser extension |
| Sepolia test ETH | Pays network transaction fees; at least `0.001 ETH` is recommended (approximately €2) | [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia) |
| Alchemy account | Provides the Sepolia RPC HTTP URL | [Alchemy](https://www.alchemy.com/) |
| Etherscan account | Provides an API key for contract verification | [Etherscan](https://etherscan.io/) |

### Network setup

1. Add the **Sepolia** network to MetaMask.
2. Create a free Alchemy account.
3. Create an Alchemy application for the Sepolia network.
4. Copy the application's **HTTP API URL**.
5. Create an Etherscan account.
6. Generate an API key for contract verification.

---

## Setup

### Step 1: Configure environment variables

From the project root:

```bash
cd deployment
cp .env.example .env
nano .env
```

Add the following values to `.env`:

| Variable | Value |
| --- | --- |
| `SEPOLIA_RPC_URL` | Your Alchemy Sepolia HTTP URL |
| `SEPOLIA_PRIVATE_KEY` | Your MetaMask private key, **without** the `0x` prefix |

> ⚠️ Never commit `.env` or share your private key.

### Step 2: Get Sepolia test ETH

1. Open the [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia).
2. Paste your wallet address.
3. Claim test ETH.

The faucet provides approximately `0.5 ETH` for testing.

---

## Deployment commands

### Option 1: Deploy with the custom deployment script

This is the recommended deployment method.

```bash
cd deployment
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/deploy.ts --network sepolia
```

The script output will show:

- Contract address
- Deployment transaction hash
- Gas used
- Token details

### Option 2: Deploy with Hardhat Ignition — not currently used

> This option is retained for reference but is not the normal project workflow.

```bash
cd deployment
npx hardhat --config hardhat/hardhat.config.cjs ignition deploy ./ignition/modules/deploy.ts --network sepolia
```

The deployment output will show:

- Contract address
- Deployment transaction hash
- Block number

---

## Verification on Etherscan

After deployment, verify the contract source code on Sepolia Etherscan.

### Automatic verification

```bash
cd deployment
npx hardhat --config hardhat/hardhat.config.cjs verify --network sepolia CONTRACT_ADDRESS
```

Example:

```bash
npx hardhat --config hardhat/hardhat.config.cjs verify --network sepolia 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### Manual verification

1. Open [Sepolia Etherscan](https://sepolia.etherscan.io/).
2. Paste the contract address.
3. Click **Verify and Publish**.
4. Select Solidity version `0.8.28`.
5. Copy the complete `Altarians42.sol` contract source.
6. Submit the verification request.

---

## Testing on Sepolia

After deployment, test token transfers with the transaction script.

```bash
cd deployment
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/test-transactions.ts --network sepolia
```

The script tests:

- Transfers between accounts
- Approval and allowance behavior
- `transferFrom` functionality
- Event emissions
- Edge cases such as insufficient balances and the zero address

> `test-transactions.ts` is already available as a reference for creating or extending Sepolia test scripts.

---

## Deployment information to document

After a successful deployment, save the following values:

| Information | Why it is useful |
| --- | --- |
| Contract address | Used to interact with the token on Sepolia and share it with users or exchanges |
| Deployment transaction hash | Provides proof of deployment and can be viewed on Etherscan |
| Block number | Identifies the deployment block on Sepolia |
| Gas used | Documents the cost of deployment |

### Example record

```text
Network: Sepolia
Contract Address: 0x...
Deployment TX: 0x...
Block: 12345678
Gas Used: 756020
Deployed At: 2026-10-04 15:45:00 UTC
Verified: Yes (on Etherscan)
```

---

## Complete workflow

```bash
# 1. Enter the deployment project
cd deployment

# 2. Configure the environment
cp .env.example .env
nano .env  # Add the RPC URL and private key

# 3. Verify the setup
npx hardhat --config hardhat/hardhat.config.cjs compile --network sepolia

# 4. Deploy the contract
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/deploy.ts --network sepolia

# 5. Verify the contract on Etherscan
npx hardhat --config hardhat/hardhat.config.cjs verify --network sepolia <CONTRACT_ADDRESS>

# 6. Test token transfers
npx hardhat --config hardhat/hardhat.config.cjs run hardhat/scripts/test-transactions.ts --network sepolia

# 7. Document the result
# Save the contract address, transaction hash, and Etherscan link.
```

---

## Important links

- [Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [MetaMask Network Setup](https://docs.metamask.io/guide/networks.html)
- [Hardhat Documentation](https://hardhat.org/docs)

---

## Troubleshooting

| Error or problem | Suggested solution |
| --- | --- |
| `Insufficient funds for gas` | Get more test ETH from the Sepolia faucet. |
| `RPC URL not configured` | Check that `.env` contains `SEPOLIA_RPC_URL`. |
| `Private key invalid` | Ensure the key contains 64 hexadecimal characters and **does not** include the `0x` prefix. |
| `Contract verification failed` | Check that the Etherscan API key is valid. |
| `Network timeout` | Try again; Sepolia may be slow. |



