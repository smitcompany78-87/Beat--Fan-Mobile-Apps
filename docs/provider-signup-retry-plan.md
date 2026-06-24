# Provider Signup Retry Plan

## Summary
Add targeted retry behavior only for the two post-registration provider signup calls:
- `POST /provider/details/addOrUpdate`
- `POST /subscriptions/:planId/subscribe`

Keep `POST /register` as a normal single-shot request. The flow stays:
1. `POST /register`
2. in parallel: provider details + subscribe
3. complete login/navigation only after both succeed

Retry only transient failures, not backend/business errors.

## Implementation Changes
- Add retry handling around the two `ProfileSetupScreen` post-register calls, not globally for every endpoint.
- Keep `POST /send-otp`, `POST /verify-otp`, `GET /subscriptions`, and `POST /register` without custom retry behavior.
- Treat these as retryable:
  - network error / fetch failure
  - timeout-style failure if surfaced by the fetch layer
  - `429`
  - `5xx`
- Treat these as non-retryable:
  - `400`
  - `401`
  - `403`
  - `404`
  - `422`
  - any backend response that includes a normal validation/business message
- Implement the retry wrapper close to signup orchestration in `ProfileSetupScreen` so behavior is explicit and isolated to provider signup.
- Use a small retry budget:
  - default: `2` retries max per call
  - short delay with backoff between attempts
- Keep the two calls parallel after register:
  - `POST /provider/details/addOrUpdate`
  - `POST /subscriptions/:planId/subscribe`
- Use `Promise.allSettled()` rather than bare `Promise.all()` so the screen can detect exactly which call failed after retries.
- Final signup success condition:
  - `register` succeeded
  - provider details eventually succeeded
  - subscribe eventually succeeded
- Final failure handling:
  - if one or both still fail after retries, do not navigate into provider home
  - show a targeted error message naming the failed step:
    - provider profile save failed
    - subscription activation failed
    - both failed
- Preserve auth token after successful `register` so retry attempts can continue using the authenticated session.

## APIs Involved
- `POST /send-otp`
  - unchanged
  - no retry customization
- `POST /verify-otp`
  - unchanged
  - no retry customization
- `GET /subscriptions`
  - unchanged for signup flow
  - optional future retry, but not part of this change
- `POST /register`
  - stays first
  - no retry customization by default
- `POST /provider/details/addOrUpdate`
  - add targeted transient-failure retry
  - called after successful register
- `POST /subscriptions/:planId/subscribe`
  - add targeted transient-failure retry
  - called after successful register

## Test Plan
- Happy path:
  - register succeeds
  - details succeeds
  - subscribe succeeds
  - app navigates to provider home
- Transient provider-details failure:
  - first attempt fails with retryable error
  - retry succeeds
  - signup completes
- Transient subscribe failure:
  - first attempt fails with retryable error
  - retry succeeds
  - signup completes
- Permanent provider-details failure:
  - returns `422` or `400`
  - no retry
  - targeted error shown
  - no provider-home navigation
- Permanent subscribe failure:
  - returns business/validation error
  - no retry
  - targeted error shown
  - no provider-home navigation
- Mixed failure:
  - one call succeeds, the other exhausts retries
  - targeted error shown for remaining failed step
  - user remains out of final provider home flow
- Double transient failure:
  - both calls fail once with retryable errors
  - both recover on retry
  - signup completes

## Assumptions
- `POST /subscriptions/:planId/subscribe` does not require provider details to be fully persisted before it starts.
- Partial success is acceptable as long as the UI blocks final navigation and clearly reports the failed step.
- Retry policy should be local to provider signup, not added to every RTK Query endpoint globally.
- Default implementation choice: `2` retries with simple backoff and `Promise.allSettled()` for result inspection.
