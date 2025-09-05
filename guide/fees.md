# Understanding Fees

Learn about the fee structure in BOND limit orders.

## Fee Overview

BOND has a transparent fee structure with minimal costs for users:

| Fee Type | Amount | When Charged | Who Pays |
|----------|---------|--------------|----------|
| **Order Creation** | Gas only | Creating order | User |
| **Execution Fee** | 0.1% | Order execution | User |
| **Gas Costs** | Variable | All transactions | User |
| **Cancellation** | Gas only | Cancelling order | User |

## Detailed Breakdown

### Execution Fee (0.1%)
- Charged on successful order execution
- Calculated based on `amountOut` (tokens received)
- Goes to keeper network for order monitoring
- Minimum fee: $0.50 equivalent

### Gas Costs
Estimated gas usage:
- **Create Order**: ~100,000 gas
- **Execute Order**: ~200,000 gas  
- **Cancel Order**: ~50,000 gas

At 50 gwei gas price:
- Create: ~$2-5
- Execute: ~$5-10
- Cancel: ~$1-3

### Network Fees
Monad's low gas costs make small orders viable:
- Average transaction: <$1
- Peak network: <$5
- Batch execution: Even lower per order

## Fee Optimization

### For Users

**Batch Operations**
- Create multiple orders in one transaction
- Cancel multiple orders together
- Reduces per-order gas costs

**Longer Deadlines**
- Less urgent orders = lower gas prices
- More time for optimal execution
- Better keeper competition

**Appropriate Order Sizes**
- Minimum viable order: ~$100
- Sweet spot: $500-10,000
- Large orders: Consider splitting

### For Keepers

**Batch Execution**
- Execute multiple compatible orders
- Share gas costs across executions
- Higher profit margins

**Gas Price Strategy**
- Monitor network conditions
- Use optimal gas prices
- Priority fee management

## Fee Comparison

### vs Centralized Exchanges

| Exchange | Maker Fee | Taker Fee | Withdrawal |
|----------|-----------|-----------|------------|
| **BOND** | 0.1% | 0.1% | Gas only |
| Binance | 0.1% | 0.1% | $5-25 |
| Coinbase | 0.5% | 0.5% | $5-10 |
| Kraken | 0.16% | 0.26% | $10-25 |

### vs Other DEX Protocols

| Protocol | Swap Fee | Limit Order Fee | Gas Costs |
|----------|----------|-----------------|-----------|
| **BOND** | N/A | 0.1% | Low (Monad) |
| Uniswap V3 | 0.05-1% | N/A | High (Ethereum) |
| dYdX | 0.05% | 0.1-0.5% | Medium (StarkEx) |
| 1inch | ~0.3% | Variable | High (Ethereum) |

## Fee Examples

### Small Order ($100)
```
Order: Buy $100 ETH at $1,800
- Execution fee: $0.10
- Gas costs: ~$2
- Total fees: ~$2.10 (2.1%)
```

### Medium Order ($1,000)
```
Order: Buy $1,000 ETH at $1,800  
- Execution fee: $1.00
- Gas costs: ~$3
- Total fees: ~$4.00 (0.4%)
```

### Large Order ($10,000)
```
Order: Buy $10,000 ETH at $1,800
- Execution fee: $10.00  
- Gas costs: ~$3
- Total fees: ~$13.00 (0.13%)
```

## Fee Collection

### Execution Fees
- Automatically deducted from `amountOut`
- Transferred to keeper that executed order
- Transparent on-chain tracking

### Gas Optimization
- Keeper networks optimize gas usage
- Batch processing for efficiency
- MEV protection included

## Refunds and Errors

### Failed Executions
- Gas costs: Lost (network requirement)
- Execution fees: Not charged
- Orders remain active for retry

### Partial Fills
- Currently not supported
- Orders must be completely fillable
- Partial fill support planned for v2

### Order Cancellation
- No execution fees charged
- Only gas costs apply
- Instant cancellation

## Fee Transparency

### Real-time Calculations
```javascript
// Calculate total fees before placing order
const order = {
  amountIn: '1000000000', // 1000 USDC
  amountOut: '500000000000000000' // 0.5 ETH
};

const executionFee = BigInt(order.amountOut) * BigInt(10) / BigInt(10000); // 0.1%
const gasEstimate = await client.estimateGas(order);
const totalGasCost = gasEstimate * gasPrice;

console.log(`Execution fee: ${executionFee} wei`);
console.log(`Gas cost: ${totalGasCost} wei`);
```

### Fee History API
```javascript
// Get fee statistics
const feeStats = await client.getFeeStats({
  period: '7d',
  tokenPair: 'ETH/USDC'
});

console.log(`Average execution fee: ${feeStats.avgExecutionFee}`);
console.log(`Average gas cost: ${feeStats.avgGasCost}`);
```

## Future Improvements

### Planned Optimizations
- **Fee sharing**: Rebates for high-volume users
- **Gas subsidies**: Protocol-sponsored gas for small orders
- **Batch discounts**: Lower fees for batch operations
- **Loyalty program**: Fee reductions for long-term users

### Layer 2 Integration
When available on additional networks:
- Even lower gas costs
- Micro-order support
- Cross-chain order routing

## Best Practices

### Minimize Fees
1. **Larger orders** have better fee efficiency
2. **Patient execution** allows for gas optimization  
3. **Batch operations** when possible
4. **Monitor gas prices** and trade during low-cost periods

### Calculate Break-even
```javascript
// Calculate minimum profitable order size
const minOrderSize = (gasCost + minExecutionFee) / expectedPriceMove;
console.log(`Minimum order size: $${minOrderSize}`);
```

## Support

Questions about fees?
- Join our [Discord](https://discord.gg/bond) community
- Review fee calculations in [Examples](/examples/basic-order)
- Check [API Documentation](/api/overview) for developers
