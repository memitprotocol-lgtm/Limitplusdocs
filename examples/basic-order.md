# Basic Order Examples

Learn by example with practical BOND limit order scenarios.

## Example 1: Simple Buy Order

Let's create a buy order to purchase ETH when the price drops to $1,800.

### Prerequisites
- USDC balance: 1,000 USDC
- Current ETH price: $2,000  
- Target: Buy ETH at $1,800

### Code Implementation

```javascript
import { BondClient } from '@bond/sdk';

const client = new BondClient({
  network: 'monad-testnet',
  privateKey: process.env.PRIVATE_KEY
});

async function createBuyOrder() {
  try {
    // Calculate amounts
    const usdcAmount = '500000000'; // 500 USDC (6 decimals)
    const targetPrice = 1800; // $1,800 per ETH
    const ethAmount = (500 / targetPrice * 1e18).toString(); // ETH amount (18 decimals)
    
    // Create the order
    const order = await client.createOrder({
      tokenIn: '0xA0b86a33E6417c8b8f9c7C6d5db1C1F8E8B9E8F8', // USDC
      tokenOut: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', // WETH
      amountIn: usdcAmount,
      amountOut: ethAmount,
      deadline: Math.floor(Date.now() / 1000) + 86400 // 24 hours
    });
    
    console.log(`✅ Buy order created: ${order.id}`);
    console.log(`📊 Will buy ${500 / targetPrice} ETH for 500 USDC at $${targetPrice}`);
    
  } catch (error) {
    console.error('❌ Error creating order:', error.message);
  }
}

createBuyOrder();
```

### Expected Outcome
- Order sits waiting for ETH price to drop to $1,800
- When price is reached, order executes automatically
- You receive ~0.278 ETH for your 500 USDC

## Example 2: Take Profit Order

Now let's create a sell order to take profit when ETH reaches $2,500.

### Prerequisites
- ETH balance: 1 ETH
- Current ETH price: $2,000
- Target: Sell ETH at $2,500

```javascript
async function createSellOrder() {
  try {
    // Calculate amounts  
    const ethAmount = '1000000000000000000'; // 1 ETH (18 decimals)
    const targetPrice = 2500; // $2,500 per ETH
    const usdcAmount = (1 * targetPrice * 1e6).toString(); // USDC amount (6 decimals)
    
    // Create the order
    const order = await client.createOrder({
      tokenIn: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', // WETH
      tokenOut: '0xA0b86a33E6417c8b8f9c7C6d5db1C1F8E8B9E8F8', // USDC  
      amountIn: ethAmount,
      amountOut: usdcAmount,
      deadline: Math.floor(Date.now() / 1000) + 604800 // 1 week
    });
    
    console.log(`✅ Sell order created: ${order.id}`);
    console.log(`📊 Will sell 1 ETH for 2,500 USDC at $${targetPrice}`);
    
  } catch (error) {
    console.error('❌ Error creating order:', error.message);
  }
}

createSellOrder();
```

## Example 3: Dollar Cost Averaging

Create multiple buy orders at different price levels to dollar cost average into a position.

```javascript
async function createDCAOrders() {
  const buyLevels = [
    { price: 1900, amount: 200 }, // Buy $200 worth at $1,900
    { price: 1800, amount: 300 }, // Buy $300 worth at $1,800  
    { price: 1700, amount: 500 }  // Buy $500 worth at $1,700
  ];
  
  const orders = [];
  
  for (const level of buyLevels) {
    try {
      const usdcAmount = (level.amount * 1e6).toString();
      const ethAmount = (level.amount / level.price * 1e18).toString();
      
      const order = await client.createOrder({
        tokenIn: '0xA0b86a33E6417c8b8f9c7C6d5db1C1F8E8B9E8F8', // USDC
        tokenOut: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', // WETH
        amountIn: usdcAmount,
        amountOut: ethAmount,
        deadline: Math.floor(Date.now() / 1000) + 2592000 // 30 days
      });
      
      orders.push(order);
      console.log(`✅ DCA order created at $${level.price}: ${order.id}`);
      
    } catch (error) {
      console.error(`❌ Error creating order at $${level.price}:`, error.message);
    }
  }
  
  console.log(`📊 Created ${orders.length} DCA orders totaling $1,000`);
  return orders;
}

createDCAOrders();
```

## Example 4: Monitoring Orders

Track your orders and handle execution events.

```javascript
async function monitorOrders() {
  // Get all active orders
  const activeOrders = await client.getMyOrders('ACTIVE');
  console.log(`📋 You have ${activeOrders.length} active orders`);
  
  // Check each order status
  for (const order of activeOrders) {
    console.log(`Order ${order.id}:`);
    console.log(`  - Pair: ${order.tokenIn} → ${order.tokenOut}`);
    console.log(`  - Amount: ${order.amountIn} → ${order.amountOut}`);
    console.log(`  - Status: ${order.status}`);
    console.log(`  - Expires: ${new Date(order.deadline * 1000).toLocaleString()}`);
  }
  
  // Set up event listener for executions
  client.on('OrderExecuted', (event) => {
    console.log(`🎉 Order ${event.orderId} executed!`);
    console.log(`💰 Received ${event.amountOut} tokens`);
  });
}

monitorOrders();
```

## Example 5: Order Management

Cancel and modify existing orders.

```javascript
async function manageOrders() {
  try {
    // Get your orders
    const orders = await client.getMyOrders('ACTIVE');
    
    if (orders.length === 0) {
      console.log('No active orders found');
      return;
    }
    
    // Cancel an order (example: cancel first order)
    const orderToCancel = orders[0];
    await client.cancelOrder(orderToCancel.id);
    console.log(`❌ Cancelled order: ${orderToCancel.id}`);
    
    // Create a new order with updated parameters
    const updatedOrder = await client.createOrder({
      tokenIn: orderToCancel.tokenIn,
      tokenOut: orderToCancel.tokenOut,
      amountIn: orderToCancel.amountIn,
      amountOut: (BigInt(orderToCancel.amountOut) * BigInt(110) / BigInt(100)).toString(), // 10% better price
      deadline: Math.floor(Date.now() / 1000) + 86400
    });
    
    console.log(`✅ Created updated order: ${updatedOrder.id}`);
    
  } catch (error) {
    console.error('❌ Error managing orders:', error.message);
  }
}

manageOrders();
```

## Common Patterns

### Range Trading
```javascript
// Set both buy and sell orders around current price
const currentPrice = await client.getPrice(WETH, USDC);

// Buy 10% below market
const buyOrder = await client.createOrder({
  // ... buy at currentPrice * 0.9
});

// Sell 10% above market  
const sellOrder = await client.createOrder({
  // ... sell at currentPrice * 1.1
});
```

### Stop Loss (Manual)
```javascript
// Create sell order below current price to limit losses
const stopLossPrice = currentPrice * 0.95; // 5% stop loss
const stopOrder = await client.createOrder({
  tokenIn: WETH,
  tokenOut: USDC,
  // ... sell at stopLossPrice
});
```

## Error Handling

Always wrap orders in try-catch blocks:

```javascript
async function safeCreateOrder(params) {
  try {
    // Validate parameters first
    if (!params.tokenIn || !params.tokenOut) {
      throw new Error('Missing required tokens');
    }
    
    // Check balances
    const balance = await client.getBalance(params.tokenIn);
    if (BigInt(balance) < BigInt(params.amountIn)) {
      throw new Error('Insufficient balance');
    }
    
    // Create order
    const order = await client.createOrder(params);
    return order;
    
  } catch (error) {
    console.error('Order creation failed:', error.message);
    
    // Handle specific errors
    if (error.code === 'BO002') {
      console.log('💡 Tip: Add more funds to your wallet');
    } else if (error.code === 'BO006') {
      console.log('💡 Tip: Adjust your price closer to market');
    }
    
    throw error;
  }
}
```

## Testing Your Orders

Before mainnet, test on Monad testnet:

1. Get testnet tokens from the faucet
2. Create small test orders first  
3. Verify order execution behavior
4. Test cancellation functionality
5. Monitor gas costs

## Next Steps

- Learn about [Fee Structure](/guide/fees)
- Explore [API Documentation](/api/overview)
- Join our [Discord](https://discord.gg/bond) community
