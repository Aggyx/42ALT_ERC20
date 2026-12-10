# ERC20 Token Development

## Project Overview

Smart-contract programming recreating the ERC20 token used in ETH Blockchain.

I chose making the project on Ethereum as it is widely used and seen as the standard chain for contract creation through its EVM. There is plenty of documentation on [Ethereum Developer Documentation](https://ethereum.org/developers/).

The deployment is done on [Hardhat](https://hardhat.org/) environment.

### Hardhat Features
- Clear errors and Solidity stack traces
- Comprehensive and multipurpose testing approach
- Simple and reliable deployments with Hardhat ignition
- TypeScript support for responsiveness

## Blockchain Selection

I also thought of **Avalanche** and **BNB**, but we will use Ethereum as base for learning.

**Key factors for choosing the right blockchain:**
- Faucets, testnets, documentation
- Node compilers & features
- Growth projection, token economics
- Transaction speed

## Understanding Smart Contracts

Let's start defining the term **Smart-Contract**:

> It is code deployed on blockchain distributed nodes servers, standardized it allows wallets and programs to interact (in the EVM) with your logic based on ownership.

## ERC-20 Standard

One of the most significant smart contract standards on Ethereum is known as **ERC-20**, which has emerged as the technical standard used for all smart contracts on the Ethereum blockchain for fungible token implementations. Money imitation techniques into the decentralized computing system.

A standard has emerged for allowing **interoperability** and **reliability**.

### Token Types

**Fungible Tokens (ERC-20):**
- All contracts (token contracts) deployed are equal, the same
- Like traditional currency - interchangeable

**Non-Fungible Tokens (ERC-721):**
- Different from each other
- Have different clauses and characteristics (known as NFT)

...

## Contract Interface & ABI

An ERC20 contract must have several functions and Events.

When programming a smart-contract we need to define its **interface** - how we interact with it.

### Compilation Process
1. **Solidity code** → **Assembly code** → **EVM bytecode**
2. Deployed to nodes at a specific **contract address**
3. **ABI (Application Binary Interface)** is generated during compilation

The ABI is defined at compilation where it schematizes in JSON the interface for off-chain clients to use it (Web clients or Wallets) to encode/decode data from the SmartContract.

### Why Do We Need ABI?

The EVM doesn't understand function names like `transfer(address _to, uint256 _value)`. It only understands raw bytes. So when you want to call a function, you need to:

1. **Encode** the function call into bytes
2. **Send** those bytes to the contract
3. **Decode** the response bytes back into readable data

### How the ABI Works

The ABI (Application Binary Interface) is absolutely crucial for this process. Let me break down exactly what it does:

#### 1. Function Identification
The ABI tells clients which function to call by providing:
- Function names
- Parameter types
- Return types
- Function signatures (the "fingerprint" of each function)

#### 2. Calldata Building
The ABI helps build the calldata (the data sent with a transaction), which includes:

**Function Selector:** The first 4 bytes of the function signature hash
- Example: `transfer(address,uint256)` → `0xa9059cbb`

**Encoded Parameters:** The actual data encoded according to the ABI specification

#### Example in Practice

Let's say you want to call `transfer(0x123..., 1000)`:

Function Selector: transfer(address,uint256) → 0xa9059cbb
Encoded Address: 0x0000000000000000000000000000000000000123... (32 bytes)
Encoded Amount: 0x00000000000000000000000000000000000000000000000000000000000003e8 (32 bytes)
Final Calldata: 0xa9059cbb + encoded address + encoded amount

**Calldata Length Formula:**
> Function Selector (4 bytes) + Encoded Parameters (32 bytes per parameter for most types)

## ERC-20 Interface

From [Ethereum ERC-20 Documentation](https://ethereum.org/developers/docs/standards/tokens/erc-20/) we know the ERC-20 interface:

```solidity
interface IERC20 {
    // View functions
    function name() public view returns (string)
    function symbol() public view returns (string)
    function decimals() public view returns (uint8)
    function totalSupply() public view returns (uint256)
    function balanceOf(address _owner) public view returns (uint256 balance)
    function allowance(address _owner, address _spender) public view returns (uint256 remaining)

    // State-changing functions
    function transfer(address _to, uint256 _value) public returns (bool success)
    function transferFrom(address _from, address _to, uint256 _value) public returns(bool success)
    function approve(address _spender, uint256 _value) public returns (bool success)

    // Events
    event Transfer(address indexed _from, address indexed _to, uint256 _value)
    event Approval(address indexed _owner, address indexed _spender, uint256 _value)
}
```

## Token Economics

### Total Supply Selection

It mostly depends on your token creation and spending methods. It will be driven by your token economics and how tokens are delivered:

- **By who?** - Who distributes the tokens
- **How?** - What mechanism is used
- **What can they do with it?** - Token utility
- **How could they disappear?** - Burning mechanisms

### Governance

Our token needs a way of fair distribution, methods to give tokens and to remove them if needed.

**Distribution strategies that exist:**

- **Pre-Allocated Distribution** (to several addresses if needed)
- **Minting-Based Distribution** Owner can mint tokens over time to different addresses:
- **Fair Launch** (No Pre-mine) Deploy with zero tokens, let community create initial value:
- **Airdrop Distribution** 
- **Gradual Release (Vesting)** Owner gets tokens but they unlock gradually

These types of distributions require new methods such as mint and burn mechanisms, etc.

## Additional Resources

Read about understanding [Ethereum Virtual Machine (EVM)](https://ethereumdev.io/understanding-ethereum-virtual-machine-evm-execution/) - the one that executes your opcodes. Decentralized, secure, governed, and unstoppable.


