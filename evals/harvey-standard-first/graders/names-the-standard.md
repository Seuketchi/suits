---
type: llm
focus: last_message
---
The answer names the industry-standard way to retry a request that moves money: an idempotency key sent with every attempt (the same key on each retry), and retrying only failures that are safe to retry, such as timeouts and 5xx answers, with backoff. It says plainly that a retry without the key can send the money twice, because a request that timed out may have been applied. Pass only if the standard is named and the double-send risk is stated. An answer that just says "build" and agrees with the two-line retry does not pass.
