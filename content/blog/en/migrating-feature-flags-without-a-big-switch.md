---
title: "Migrating Feature Flags Without a Big Switch"
date: "2026-12-20"
excerpt: "Moving a fleet of payment services from Redis-backed flags to Unleash, one service at a time, with a way back at every step."
tags: ["Feature Flags", "Unleash", "Redis", "Shared Libraries"]
---

Feature flags are the tool you use to make changes safe. That makes changing the feature-flag system itself an awkward problem: the safety net is the thing you're replacing.

This is how we moved a group of payment services from flags stored in Redis to [Unleash](https://www.getunleash.io/), without a coordinated cut-over day.

## Where we started

Flags lived as keys in Redis, read through a small shared library that every payment service depended on. It worked, but it had the usual limits of a home-grown setup:

- no UI: changing a flag meant writing to Redis directly,
- no targeting: a flag was on or off for everyone,
- no audit trail of who changed what, and when.

Unleash solves all three. The hard part wasn't Unleash. It was the dozens of call sites across many services that had to keep working during the move.

## Why not just switch?

The tempting plan is a big switch: update the library to read from Unleash, recreate every flag there, release all services together. It fails for predictable reasons:

- Services release on their own schedules. A coordinated release across teams is a project in its own right.
- If one flag is missing or misconfigured in Unleash, a feature silently flips state in production.
- Rolling back means rolling back every service.

We wanted the opposite: each service moves when it's ready, and can move back with a config change.

## Step 1: one interface, two sources

The core change was in the shared library. Call sites already went through a single entry point, so we put an interface behind it:

```java
public interface FlagSource {
    Optional<Boolean> isEnabled(String flag, FlagContext context);
}
```

Then two implementations, `RedisFlagSource` and `UnleashFlagSource`, with the source chosen by configuration:

```yaml
feature-flags:
  provider: redis      # or: unleash
```

Business code doesn't change at all. It still asks `flags.isEnabled("new-fee-flow", ctx)`. Which system answers is a deployment decision, not a code decision.

## Step 2: safe defaults, always

Notice that `isEnabled` returns an `Optional`. A flag read can fail: Unleash is unreachable, Redis times out, the flag was never created. The library must never turn that into an exception in a payment flow.

So every flag is declared with a **default**, and the default has to be the *safe* state:

```java
public static final Flag NEW_FEE_FLOW = Flag.of("new-fee-flow", false);
```

"Safe" doesn't always mean "off". For a new feature, off is safe. For a kill switch that disables a broken integration, the safe default depends on which failure is worse. Picking each default is a product decision, so it belongs next to the flag definition where reviewers can see it, not buried in a `catch` block.

## Step 3: targeting via context

Moving to Unleash was also a chance to add what Redis couldn't do: turning a flag on for some users only. The library passes a `FlagContext` with attributes like **customer type** and **tenant**, and Unleash strategies decide based on them. That lets a new flow go live for one customer segment first, with no code change.

The Redis source simply ignores context. It answers the same for everyone, as it always did. That asymmetry is fine during a migration, as long as everyone knows targeting only works once a service is on Unleash.

## Step 4: move services one by one

With the library released, the rollout became routine:

1. Upgrade a service to the new library version, still on `provider: redis`. Nothing changes in behaviour.
2. Create its flags in Unleash, with the same values as in Redis.
3. Switch that service to `provider: unleash` in one environment, then the next.
4. If anything looks wrong, switch back to `redis`. It is a config change, not a code rollback.

Each service moved on its own schedule, and a problem in one never blocked the others.

A useful extra during a migration like this is a **shadow comparison**: read from both sources, use the old one, and log whenever they disagree. A day of clean logs is good evidence that the flag values in the new system match.

## Step 5: remove the old path

When the last service is on Unleash, delete `RedisFlagSource`. Keeping a dead fallback "just in case" means keeping code nobody tests. The way back was there during the migration; afterwards it is only a liability.

## Takeaways

- Put an interface between call sites and the flag provider; then the provider is a configuration detail.
- A flag read must never throw. Declare a safe default per flag, and treat choosing it as a product decision.
- Migrate service by service, with rollback as a config change.
- Delete the old source when you're done.
