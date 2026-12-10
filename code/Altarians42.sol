// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

// interface IERC20 {
//     function name() public view returns (string);
//     function symbol() public view returns (string);
//     function decimals() public view returns (uint8);
//     function totalSupply() public view returns (uint256);
//     function balanceOf(address _owner) public view returns (uint256 balance);
//     function allowance(address _owner, address _spender) public view returns (uint256 remaining);

//     function transfer(address _to, uint256 _value) public returns (bool success);
//     function transferFrom(address _from, address _to, uint256 _value) public returns(bool success);
//     function approve(address _spender, uint256 _value) public returns (bool success);


//     event Transfer(address indexed _from, address indexed _to, uint256 _value);
//     event Approval(address indexed _owner, address indexed _spender, uint256 _value);
// }


contract Altarians42 {
    string public name = "42Altarians";
    string public symbol = "42ALT";
    uint8 public decimals = 18;
    uint256 public totalSupply = 42000000000 * 10**18; // 42 billion tokens with 18 decimals
    address public owner;
    
    // register of balances of addresses (users)
    mapping(address => uint256) public balanceOf;
    // owner(address1) allows user(address2) to use amount(uint256) of tokens
    mapping(address => mapping(address => uint256)) public allowance;
    
    event Transfer(address indexed _from, address indexed _to, uint256 _value);
    event Approval(address indexed _owner, address indexed _spender, uint256 _value);
    

    constructor(){
        owner = address(msg.sender);
        balanceOf[owner] = totalSupply; // here we skip the supply mechanism
        emit Transfer(address(0), owner, totalSupply);
    }

    function get_name() public view returns (string memory){
        return name;
    }

    function get_symbol() public view returns (string memory){
        return symbol;
    }

    function get_decimals() public view returns (uint8){ 
        return decimals;
    }

    function get_totalSupply() public view returns (uint256){
        return totalSupply;
    }

    function get_balanceOf(address _owner) public view returns (uint256 balance){
        require(_owner != address(0), "Owner address is 0");
        balance = balanceOf[_owner];
        // Notice we return local variable of function. As defined in the function return signature.
        return balance;
    }

    function get_allowance(address _owner, address _spender) public view returns (uint256 remaining){
        remaining = allowance[_owner][_spender];
        return remaining;
    }

    function transfer(address _to, uint256 _value) public returns (bool success)
    {
        require(_to != address(0), "To address is 0");
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    }
    function transferFrom(address _from, address _to, uint256 _value) public returns(bool success)
    {
        require(_value > 0, "Value is 0");
        require(balanceOf[_from] >= _value, "Insufficient balance");
        require(allowance[_from][msg.sender] >= _value, "Insufficient allowance");
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        emit Transfer(_from, _to, _value);
        return true;
    }
    
    function approve(address _spender, uint256 _value) public returns (bool success)
    {
        require(_spender != address(0), "Spender address is 0");
        require(_value > 0, "Value is 0");
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }
}
