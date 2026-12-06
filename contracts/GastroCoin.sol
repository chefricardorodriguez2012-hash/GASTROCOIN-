// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract GastroCoin is ERC20 {
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10**18;

    constructor(address initialHolder)
        ERC20("GASTROCOIN", "GASTROCOIN")
    {
        require(initialHolder != address(0), "Invalid holder");
        _mint(initialHolder, MAX_SUPPLY);
    }
}
