# Solidity Types and Structure of a Contract
    -   State Variables
    -   functions types
    -   Memory
    -   Modifiers
Useful links:
- https://docs.soliditylang.org/en/latest/structure-of-a-contract.html
- https://docs.soliditylang.org/en/latest/contracts.html
- https://docs.soliditylang.org/en/latest/contracts.html#function-parameters-and-return-variables

## Memory Storage Options

### 1. **Storage** (Permanent)
- **Location**: Stored on blockchain permanently
- **Cost**: Most expensive (persistent storage)
- **Scope**: Contract state variables
- **Lifetime**: Permanent (until contract is destroyed)
- **Usage**: State variables, persistent data

```solidity
contract Example {
    string public name; // Storage - permanent on blockchain
    uint256 public totalSupply; // Storage - permanent on blockchain
}
```

### 2. **Memory** (Temporary)
- **Location**: Temporary storage during function execution
- **Cost**: Moderate (temporary storage)
- **Scope**: Function parameters, local variables
- **Lifetime**: Function execution only
- **Usage**: Temporary data, function parameters

```solidity
function processData(string memory input) public pure returns (string memory) {
    string memory temp = input; // Memory - temporary
    return temp;
}
```

### 3. **Calldata** (Read-only)
- **Location**: Function call data (read-only)
- **Cost**: Cheapest (no copying)
- **Scope**: Function parameters only
- **Lifetime**: Function execution only
- **Usage**: Read-only function parameters

```solidity
function readData(string calldata input) public pure returns (string memory) {
    return input; // Calldata - read-only, no copying
}
```

## Function Modifiers

### 1. **Visibility Modifiers**

#### **public**
- **Access**: Anyone can call
- **Gas Cost**: Higher (creates getter function)
- **Usage**: External and internal access
- **Example**: `function name() public view returns (string)`

#### **external**
- **Access**: Only external calls (not internal)
- **Gas Cost**: Lower than public
- **Usage**: External calls only
- **Example**: `function transfer(address to, uint256 amount) external returns (bool)`

#### **internal**
- **Access**: Contract and derived contracts only
- **Gas Cost**: Lower
- **Usage**: Internal functions, helper functions
- **Example**: `function _mint(address to, uint256 amount) internal`

#### **private**
- **Access**: Current contract only
- **Gas Cost**: Lowest
- **Usage**: Private helper functions
- **Example**: `function _validateTransfer(address from, address to) private`

### 2. **State Mutability Modifiers**

#### **view**
- **Behavior**: Read-only, doesn't modify state
- **Gas Cost**: Free (no transaction)
- **Usage**: Read state variables, calculations
- **Example**: `function balanceOf(address owner) public view returns (uint256)`

#### **pure**
- **Behavior**: No state access, no side effects
- **Gas Cost**: Free (no transaction)
- **Usage**: Pure calculations, constants
- **Example**: `function calculate(uint256 a, uint256 b) public pure returns (uint256)`

#### **payable**
- **Behavior**: Can receive ETH
- **Gas Cost**: Variable (depends on logic)
- **Usage**: Functions that handle ETH
- **Example**: `function deposit() public payable`

#### **Default (no modifier)**
- **Behavior**: Can modify state
- **Gas Cost**: Variable (depends on operations)
- **Usage**: State-changing functions
- **Example**: `function transfer(address to, uint256 amount) public returns (bool)`

## Memory Usage Guidelines

### **When to Use Each Memory Type:**

#### **Use Storage for:**
- State variables (permanent data)
- Data that needs to persist
- Contract configuration

#### **Use Memory for:**
- Function parameters (strings, arrays)
- Local variables that need modification
- Temporary data processing

#### **Use Calldata for:**
- Read-only function parameters
- Large arrays/strings (saves gas)
- External function parameters

### **Gas Optimization Tips:**

1. **Use `calldata` for read-only parameters** (saves gas)
2. **Use `memory` only when you need to modify data**
3. **Use `storage` only for persistent data**
4. **Prefer `external` over `public` for external-only functions**

## Common Patterns

### **ERC20 Token Functions:**

```solidity
// State variables (storage)
string public name;
string public symbol;
uint8 public decimals;
uint256 public totalSupply;

// View functions (memory for return values)
function name() public view returns (string memory) {
    return name; // Returns storage variable
}

// State-changing functions (no memory modifier needed)
function transfer(address to, uint256 amount) public returns (bool) {
    // Implementation
    return true;
}
```

### **Memory vs Calldata Example:**

```solidity
// Expensive - copies data to memory
function processString(string memory input) public pure returns (string memory) {
    return input;
}

// Cheaper - uses calldata directly
function processString(string calldata input) public pure returns (string memory) {
    return input;
}
```

## Best Practices

1. **Always specify memory location** for complex types (strings, arrays)
2. **Use `calldata` for read-only external parameters**
3. **Use `memory` for local variables that need modification**
4. **Use `storage` only for state variables**
5. **Prefer `view` and `pure` when possible** (free gas)
6. **Use `external` instead of `public`** for external-only functions
