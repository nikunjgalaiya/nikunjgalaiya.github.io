# Stock decision scenario

The portfolio refresh on 15 December 2026 added editable assumptions to the stock decision example. The scenario asks when a buyer should review a replenishment order and how the suggested quantity changes as the stock position moves across the trigger.

The inputs and policy are fictional. The example uses no employer inventory data and does not place orders.

## Decision rule

- Stock position is on-hand stock plus units already on order.
- The reorder point is daily demand multiplied by lead time, plus 12 safety units.
- When demand is positive and the position is at or below the reorder point, the suggested quantity tops up to the target, rounded up to packs of six. The target covers lead time plus seven review days and the 12 safety units.
- Zero demand produces a message to review the assumption. A blank or invalid input suppresses the quantity.

The fixed safety allowance, review period and pack size make the rule transparent. A real policy would need values agreed with buyers and evidence about demand, lead-time variation and supplier constraints.

## Acceptance checks

Start with 12 units on order, demand of six per day and a lead time of five days. The trigger is 42 units and the target is 84.

| Scenario | Expected and observed result |
| --- | --- |
| 24 units on hand (position 36) | Review 48 units |
| 30 units on hand (position 42) | Review 42 units at the inclusive trigger |
| 31 units on hand (position 43) | Display “Above the trigger” |
| Set daily demand to zero | Display “No demand assumed” |
| Clear the demand field | Ask for valid inputs and suppress the quantity |
| Reset the scenario | Restore the default assumptions and the 48-unit result |

These six checks passed on 17 December 2026 in a local Node.js harness with simulated DOM controls. The tested [JavaScript](https://github.com/nikunjgalaiya/nikunjgalaiya.github.io/blob/b2b76136d7eaddc290f191593ffcd11b94f7204f/app.js) matched the published source by Git blob hash. The harness checks rule outputs and event handling. Browser rendering, accessibility and business sign-off were outside this check.

[Scenario implementation commit](https://github.com/nikunjgalaiya/nikunjgalaiya.github.io/commit/8ede160d5ebdced4540f409a2fd4598e4bed9907)
