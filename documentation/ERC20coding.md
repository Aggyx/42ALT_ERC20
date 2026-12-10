# Coding Guide

Once we know a bit of Solidity syntax we can start creating our Contract Class;
```solidity
contract Altarians42 {

}
```

that's all ! contract keyword create Class-based object with special storage and type defintions

We will start creating the necessary variables inside as State variables.
Based on the interface functions of an ERC20 contract we need 6 variables; name,symbol,totalsupply, balanceOf, allowance.
(Obviously we can add more)
```solidity
contract Altarians42 {
    string public name = "Altarians42";
    string public symbol = "ALT42";
    uint8 public decimals = 18; //unsigned 8 bytes for small number
    uint256 public totalSupply = 4200000000; 

    mapping(address => uint256) public balanceOf; // register of balances of addresses (users)
    mapping(address => mapping(address => uint256)) public allowance; // owner(address1) allows user(address2) to use amount(uint256) of tokens. 2d mapping
    
    //  Getter Functions
    function name() public view returns (string);
    function symbol() public view returns (string);
    function decimals() public view returns (uint8);
    function totalSupply() public view returns (uint256);
    function allowance(address _owner, address _spender) public view returns (uint256 remaining);
    function balanceOf(address _owner) public view returns (uint256 balance);
```

Then we implement basic Token handling for Wallets and SmartContracts. Sending them. We will need a transfer function and an approval system to allow a third contract allow sending tokens from another function transferFrom that will have the FROM param of the connected wallet (to the DEX or whatever contract is interacting with Altarians).  

## Transfer
    - @arg _to address cannot be 0
    - balanceOf sender (function caller) must be greater or equal
    - Changes State variable
    - Emits a Transfer Event
    - returns bool
```solidity
    function transfer(address _to, uint256 _value) public returns (bool success)
    {
        require(_to != address(0), "To address is 0");
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    }
```

## Approve

Allows _spender use _value amount of Altarians42 in caller address.
    - @arg _spender cannot be 0
    - @arg _value 
```solidity
   function approve(address _spender, uint256 _value) public returns (bool success)
    {
        require(_spender != address(0), "Spender address is 0");
        require(_value > 0, "Value is 0");
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }
```
Used for mapping smartcontract, giving permission to spend _value 42ALT on behalf of _spender

## TransferFrom
    - @arg _from cannot be 0
    - @arg _to cannot be 0
    - balanceOf sender (function caller) must be greater or equal
    - Must be allowed to spend such quantities
```solidity
    function transferFrom(address _from, address _to, uint256 _value) public returns(bool success)
    {
        require(_value > 0, "Value is 0");
        require(balanceOf[_from] >= _value, "Insufficient balance");
        require(allowance[_from][msg.sender] >= _value, "Insufficient allowance");
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        emit Transfer(_from, _to, _value);
    }
```




