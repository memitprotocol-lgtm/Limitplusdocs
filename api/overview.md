# API Overview

BOND provides multiple interfaces for interacting with the limit order protocol.

## Integration Options

### Web3 Frontend
- JavaScript SDK for dApp integration
- React components and hooks
- TypeScript support included

### Smart Contracts
- Direct contract interaction
- Custom keeper implementation
- Advanced order management

### GraphQL API
- Historical order data
- Real-time price feeds
- Analytics and reporting

## Quick Start

### Install SDK

```bash
npm install @bond/sdk
# or
yarn add @bond/sdk
```

### Basic Usage

```javascript
import { BondClient } from '@bond/sdk';

// Initialize client
const client = new BondClient({
  network: 'monad-testnet',
  providerUrl: 'https://rpc.monad.io'
});

// Create a limit order
const order = await client.createOrder({
  tokenIn: '0x...', // USDC
  tokenOut: '0x...', // ETH
  amountIn: '100000000', // 100 USDC
  amountOut: '50000000000000000', // 0.05 ETH
  deadline: Math.floor(Date.now() / 1000) + 86400 // 24 hours
});

console.log('Order created:', order.id);
```

## Core Contracts

### LimitOrderManager
Main contract for order lifecycle management.

**Address (Testnet)**: `0x742d35cc6644c068532e6a86b71c65f98c5fbaf9`

```solidity
interface ILimitOrderManager {
    function createOrder(
        address tokenIn,
        address tokenOut, 
        uint256 amountIn,
        uint256 amountOut,
        uint256 deadline
    ) external returns (uint256 orderId);
    
    function cancelOrder(uint256 orderId) external;
    function executeOrder(uint256 orderId) external;
    function getOrder(uint256 orderId) external view returns (Order memory);
}
```

### OrderBook
Query interface for order data.

```solidity
interface IOrderBook {
    function getActiveOrders(address user) external view returns (uint256[] memory);
    function getOrdersByPair(address tokenA, address tokenB) external view returns (uint256[] memory);
    function getOrderHistory(address user, uint256 limit) external view returns (Order[] memory);
}
```

## Data Structures

### Order Struct

```solidity
struct Order {
    uint256 id;
    address user;
    address tokenIn;
    address tokenOut;
    uint256 amountIn;
    uint256 amountOut;
    uint256 deadline;
    OrderStatus status;
    uint256 createdAt;
    uint256 executedAt;
}

enum OrderStatus {
    ACTIVE,
    EXECUTED, 
    CANCELLED,
    EXPIRED
}
```

## Events

### OrderCreated
```solidity
event OrderCreated(
    uint256 indexed orderId,
    address indexed user,
    address tokenIn,
    address tokenOut,
    uint256 amountIn,
    uint256 amountOut,
    uint256 deadline
);
```

### OrderExecuted  
```solidity
event OrderExecuted(
    uint256 indexed orderId,
    address indexed executor,
    uint256 amountIn,
    uint256 amountOut,
    uint256 executionPrice
);
```

### OrderCancelled
```solidity
event OrderCancelled(
    uint256 indexed orderId,
    address indexed user
);
```

## Error Codes

Common errors and their meanings:

| Code | Error | Description |
|------|-------|-------------|
| `BO001` | InvalidTokenPair | Token pair not supported |
| `BO002` | InsufficientBalance | Not enough tokens to create order |  
| `BO003` | OrderNotFound | Order ID does not exist |
| `BO004` | Unauthorized | Not order owner |
| `BO005` | OrderExpired | Past deadline |
| `BO006` | InvalidPrice | Price outside acceptable range |

## Rate Limits

### Public Endpoints
- 100 requests per minute
- 1000 requests per hour
- No authentication required

### Authenticated Endpoints  
- 1000 requests per minute
- 10000 requests per hour
- API key required

## Network Information

### Monad Testnet
- **RPC URL**: `https://rpc.monad-testnet.io`
- **Chain ID**: `41454`
- **Explorer**: `https://explorer.monad-testnet.io`
- **Faucet**: `https://faucet.monad-testnet.io`

### Contract Addresses
```javascript
const CONTRACTS = {
  LimitOrderManager: '0x742d35cc6644c068532e6a86b71c65f98c5fbaf9',
  OrderBook: '0x8f3cf7ad23cd3cadbd9735aff958023239c6a063',
  PriceOracle: '0x4ed7c70f96b99c776995fb64377f0d4ab3b0e1c1'
};
```

## SDK Reference

### Client Methods

```typescript
class BondClient {
  // Order Management
  createOrder(params: CreateOrderParams): Promise<Order>;
  cancelOrder(orderId: string): Promise<Transaction>;
  getOrder(orderId: string): Promise<Order>;
  
  // User Queries
  getMyOrders(status?: OrderStatus): Promise<Order[]>;
  getOrderHistory(limit?: number): Promise<Order[]>;
  
  // Market Data
  getPrice(tokenA: string, tokenB: string): Promise<Price>;
  getPairs(): Promise<TradingPair[]>;
  
  // Utils
  estimateGas(params: CreateOrderParams): Promise<bigint>;
  simulateOrder(params: CreateOrderParams): Promise<SimulationResult>;
}
```

### Type Definitions

```typescript
interface CreateOrderParams {
  tokenIn: string;
  tokenOut: string; 
  amountIn: string;
  amountOut: string;
  deadline: number;
  slippage?: number;
}

interface Order {
  id: string;
  user: string;
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
  amountOut: string;
  deadline: number;
  status: OrderStatus;
  createdAt: number;
  executedAt?: number;
}
```

## Next Steps

- Try [Integration Examples](/examples/basic-order)
- Learn about [Fee Structure](/guide/fees)
- Join our [Discord](https://discord.gg/bond) community
