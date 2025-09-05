# How BOND Works

Understanding BOND's architecture will help you use the protocol more effectively and troubleshoot any issues.

## Architecture Overview

BOND consists of three main components:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Orders   │    │ Keeper Network  │    │  Uniswap V3     │
│                 │    │                 │    │                 │
│ • Create Orders │◄──►│ • Monitor Pools │◄──►│ • Price Feeds   │
│ • Cancel Orders │    │ • Execute Orders│    │ • Swap Execution│
│ • View Status   │    │ • Gas Optimization│  │ • Liquidity     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Order Lifecycle

### 1. Order Creation
When you place a limit order:
- Order details are stored on-chain in the LimitOrderManager contract
- Your tokens remain in your wallet (no pre-deposit required)
- A unique order ID is generated for tracking

### 2. Market Monitoring
The Keeper Network continuously:
- Monitors Uniswap V3 pool prices
- Checks all active orders for execution conditions
- Calculates optimal execution paths

### 3. Order Execution
When conditions are met:
- Keeper calls the execution function
- Your tokens are swapped via Uniswap V3
- You receive the target amount of desired tokens
- Order is marked as completed

### 4. Settlement
After execution:
- Tokens are automatically sent to your wallet
- Execution fees are deducted
- Transaction details are recorded on-chain

## Smart Contracts

### LimitOrderManager
The main contract that:
- Stores order data
- Validates order parameters  
- Handles order execution logic
- Manages user permissions

### Key Functions

```solidity
// Create a new limit order
function createOrder(
    address tokenIn,
    address tokenOut,
    uint256 amountIn,
    uint256 amountOut,
    uint256 deadline
) external

// Cancel an existing order
function cancelOrder(uint256 orderId) external

// Execute orders (called by keepers)
function executeOrder(uint256 orderId) external
```

## Price Discovery

BOND uses Uniswap V3's price oracles to:
- **Track real-time prices** across all supported pairs
- **Calculate execution feasibility** for pending orders
- **Determine optimal routing** through liquidity pools

### Price Feeds
- Primary: Uniswap V3 TWAP (Time-Weighted Average Price)
- Backup: Direct pool price queries
- Validation: Multiple pool price comparison

## Keeper Network

Keepers are automated services that:
- **Monitor the mempool** for profitable execution opportunities
- **Batch multiple orders** to reduce gas costs
- **Compete for execution** ensuring fast order fills
- **Get rewarded** with execution fees

### Keeper Incentives
- Earn fees for successful order execution
- Higher rewards for gas-efficient batching
- Priority system for reliable keepers

## Gas Optimization

BOND implements several gas-saving strategies:

### Batch Execution
Multiple orders can be executed in a single transaction when:
- Orders target the same token pair
- Execution prices are aligned
- Gas savings exceed individual execution costs

### Smart Routing
- Automatic path optimization through Uniswap V3
- Multi-hop routing when beneficial
- Pool fee tier selection

### Just-In-Time Approval
- Token approvals only when needed
- Minimal approval amounts for security
- Approval batching for multiple orders

## Security Model

### Non-Custodial Design
- Users maintain control of their funds
- No pre-deposits required
- Funds only move during execution

### Order Validation
- Price reasonableness checks
- Deadline enforcement
- Slippage protection

### Keeper Authorization
- Whitelisted keeper addresses
- Execution limits per keeper
- Performance monitoring

## Supported Networks

Currently deployed on:
- **Monad Testnet**: For testing and development
- **Monad Mainnet**: Coming soon

## Limitations

Be aware of these current limitations:
- Orders must be fully fillable (no partial fills yet)
- Maximum order size limits based on pool liquidity
- Minimum viable order size due to gas costs

## Next Steps

- Understand [Fee Structure](/guide/fees)
- Explore [API Integration](/api/overview)
- Try [Code Examples](/examples/basic-order)
