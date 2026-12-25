---
title: "A Timeout Is Not a Failure: Handling Unknown Results in Payments"
date: "2026-12-10"
excerpt: "When a payment call times out, you don't know what happened on the other side. Treating that as an ordinary failure is how customers end up with money stuck on hold."
tags: ["Payments", "Distributed Systems", "Spring Boot"]
---

Most code treats a remote call as having two outcomes: it worked, or it failed. In payments that model is wrong, and the gap shows up in the worst possible place: a customer's balance.

## The three outcomes

A typical payment runs in steps:

1. **Hold** the money on the customer's account.
2. **Call** the partner (a biller, another bank, a card network).
3. **Settle** the hold if the partner accepted, or **reverse** it if they refused.

Now suppose step 2 times out. What happened?

- Maybe the request never reached the partner.
- Maybe the partner processed it and the response got lost on the way back.
- Maybe the partner is still processing it.

You can't tell which. So a remote call really has **three** outcomes: *success*, *failure*, and *unknown*. A timeout belongs in the third group, not the second.

## Why "just treat it as failed" goes wrong

If unknown gets handled like failure, the flow usually stops: it logs an error, marks the transaction failed and returns. But the hold from step 1 is still there. Nothing settled it and nothing reversed it. From the customer's point of view, the money left their available balance and the payment "failed". That support ticket is entirely fair.

The other mistake goes the opposite way: treating unknown as success and settling. If the partner never got the request, you charged the customer for something that didn't happen.

Neither guess is safe. Unknown needs its own path.

## Give "unknown" its own path

What works is to make the outcome explicit in the type system, so no flow can forget the third case:

```java
sealed interface CallOutcome {
    record Accepted(String partnerRef) implements CallOutcome {}
    record Rejected(String reason)     implements CallOutcome {}
    record Unknown(Throwable cause)    implements CallOutcome {}
}
```

With a `switch` over a sealed type, the compiler forces every caller to decide what `Unknown` means for its flow:

```java
switch (outcome) {
    case Accepted a -> settle(hold, a.partnerRef());
    case Rejected r -> reverse(hold, r.reason());
    case Unknown u  -> reverseAndNotify(hold, u.cause());
}
```

For an authorization-style hold, the safe default for `Unknown` is usually to **reverse the hold and tell the other side**, so both systems end in the same state. If the partner did process the request, that notice lets them cancel or reconcile it. The rule is simple: never leave money parked in a state nobody owns.

Some flows can do better and **ask** first: query the partner for the transaction status, then settle or reverse based on the answer. That works when the partner offers a reliable status API. Even then you still need a fallback for when the status query times out too.

## Not every timeout is unknown

Timeouts are not all the same, and telling them apart pays off:

- **Connect timeout**: the connection was never established, so the request was never sent. That is a real failure, and it is safe to treat it as one.
- **Read / response timeout**: the request was sent and the reply never arrived. That is the true unknown.

Putting this rule in **one shared place**, a single classifier that turns exceptions into `CallOutcome`, is better than repeating `catch (TimeoutException e)` in every flow. When the rule lives in twenty places, it ends up implemented twenty slightly different ways.

```java
CallOutcome classify(Throwable error) {
    if (error instanceof ConnectException)         return new Rejected("never sent");
    if (error instanceof PartnerRejection rejected) return new Rejected(rejected.reason());
    return new Unknown(error); // timeouts, resets, anything not proven to have failed
}
```

Note the default: an error counts as a failure only when you can prove the request had no effect. A connection reset halfway through the response is just as unknown as a timeout. When in doubt, it's `Unknown`.

## Make the reversal safe to repeat

Once unknown leads to a reversal, the reversal itself becomes a remote call that can time out. So it has to be **idempotent**: keyed on the original transaction, so that sending it twice has the same effect as sending it once. Then the answer to "did the reversal go through?" is always "send it again", which is a much better answer than "check manually".

The same goes for the original request: send a stable idempotency key, so a retry on the partner's side can't create a second charge.

## Measure it

Finally, unknown should be visible. A metric that classifies each payment as **settled, failed, timed out, or still processing** turns "we sometimes have stuck money" into a number on a dashboard. A rising timed-out rate for one partner is often the first sign that something upstream is wrong, long before customers notice.

## Takeaways

- A remote call has three outcomes. Model all three.
- Treating a timeout as failure leaves money on hold. Treating it as success charges for nothing.
- For holds, the safe default for unknown is: reverse, and inform the other side.
- Classify errors in one place. A connect timeout is not the same as a read timeout.
- Make reversals and retries idempotent so "try again" is always safe.
