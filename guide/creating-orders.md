# Creating Orders

Learn the details of placing different types of limit orders with BOND.

## Order Types

### Market vs Limit Orders

| Order Type | Execution | Price | Use Case |
|-----------|-----------|-------|----------|
| **Market** | Immediate | Current market price | Quick trades, urgent execution |
| **Limit** | When conditions met | Your specified price | Strategic entries/exits |

BOND focuses exclusively on **limit orders** for precise trading control.

## Order Parameters

### Required Fields

**Token Pair**
- `tokenIn`: Token you're selling
- `tokenOut`: Token you're buying  
- Must be supported on Uniswap V3

**Amounts**
- `amountIn`: Exact amount you're selling
- `amountOut`: Minimum amount you want to receive
- Determines your limit price: `price = amountOut / amountIn`

**Deadline**
- Maximum time order stays active
- Prevents stale orders from executing
- Can be cancelled before deadline

### Optional Parameters

**Slippage Tolerance**
- Default: 0.5%
- Maximum price deviation allowed
- Protects against minor price movements

**Gas Price**
- Priority fee for faster execution
- Higher fees = faster fills
- Auto-calculated based on network conditions

## Placing Your Order

### Via Web Interface

1. **Select Tokens**: Choose your trading pair
2. **Set Amount**: Enter how much you want to trade  
3. **Set Price**: Specify your target price
4. **Review Details**: Check all parameters
5. **Submit**: Sign transaction in your wallet

### Via Contract Call

```solidity
// Example: Sell 100 USDC for ETH at $2000
limitOrderManager.createOrder(
    0xA0b86a33E6417c8b8f9c7C6d5db1C1F8E8B9E8F8, // USDC
    0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2, // WETH  
    100000000, // 100 USDC (6 decimals)
    50000000000000000, // 0.05 ETH (18 decimals) 
    block.timestamp + 86400 // 24 hour deadline
);
```

## Price Calculation

### Setting Limit Prices

**Buy Orders (Buy Low)**
- Set price **below** current market
- Order executes when price drops to your level
- Example: Market at $100, set buy at $95

**Sell Orders (Sell High)**  
- Set price **above** current market
- Order executes when price rises to your level
- Example: Market at $100, set sell at $105

### Price Impact Consideration

Large orders may experience price impact:
- Check available liquidity at your target price
- Consider splitting large orders
- Monitor pool depth for optimal sizing

## Order Validation

BOND performs several checks before accepting orders:

### Price Reasonableness
- Order price within 50% of current market price
- Prevents obvious error orders
- Can be overridden with confirmation

### Balance Verification
- Sufficient token balance in your wallet
- Required token approval for the contract
- Account for potential gas costs

### Pool Liquidity Check
- Target pair exists on Uniswap V3
- Minimum liquidity threshold met
- Multiple fee tiers supported

## Gas Considerations

### Transaction Costs
- Order creation: ~100k gas
- Order execution: ~200k gas  
- Order cancellation: ~50k gas

### Cost Optimization Tips
- **Batch orders** when possible
- **Longer deadlines** reduce urgency costs
- **Standard gas** for non-urgent orders

## Common Patterns

### Buy the Dip Strategy
```javascript
// Set multiple buy orders at different levels
const buyLevels = [0.95, 0.90, 0.85]; // 5%, 10%, 15% below market
buyLevels.forEach(level => {
    createOrder({
        tokenIn: 'USDC',
        tokenOut: 'ETH', 
        price: currentPrice * level,
        amount: investmentAmount / buyLevels.length
    });
});
```

### Take Profit Ladder
```javascript
// Set multiple sell orders at different profit levels  
const profitLevels = [1.10, 1.20, 1.30]; // 10%, 20%, 30% profit
profitLevels.forEach(level => {
    createOrder({
        tokenIn: 'ETH',
        tokenOut: 'USDC',
        price: buyPrice * level, 
        amount: holdings / profitLevels.length
    });
});
```

## Best Practices

### 🎯 Strategic Pricing
- Use technical analysis for price targets
- Consider support/resistance levels
- Factor in market volatility

### ⏰ Appropriate Deadlines
- Short-term trades: 24-48 hours
- Swing trades: 1-2 weeks  
- Long-term: 30+ days

### 🔍 Monitor Execution
- Check order status regularly
- Adjust strategy based on market conditions
- Cancel stale orders to free up capital

### 💰 Size Appropriately
- Start small to learn the system
- Scale up as you gain experience
- Consider gas costs for small orders

## Troubleshooting

Common issues and solutions:

| Problem | Cause | Solution |
|---------|-------|----------|
| Order rejected | Insufficient balance | Add funds to wallet |
| High gas fees | Network congestion | Wait for lower gas or increase limit |
| Order not executing | Price not reached | Check market price vs order price |
| Slippage errors | Pool volatility | Increase slippage tolerance |

## Next Steps

- Understand [Fee Structure](/guide/fees)
- Try [Code Examples](/examples/basic-order)
- Explore [API Documentation](/api/overview)
