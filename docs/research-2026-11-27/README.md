The observations for all seven original records were retained in the repeated default scenarios on mcp-remote 0.17.1.

# mcp-remote 0.17.1 assessment

27 November 2026. Research by Alex Gercog. The recorded comparison used a synthetic loopback fixture and the same default scenario set as the 19 November assessment. The two new authorization-server options were outside the comparison. F-04 and F-11 retain their hardening classification. Published CVE version ranges were outside the assessment.

## Recorded observations

| Record | Evidence on 0.17.1 | Boundary |
|---|---|---|
| F-01 | The selected metadata-discovery observation was retained in the full-CLI replay. | Bound to the measured discovery cases. |
| F-02 | The same two credential-recipient failures recurred in the initial series. The two cache series retained their previous counts and failure identities. | Recipient and verdict apply to the recorded fixture cases. |
| F-04 | The controlled key comparison and its two comparison checks matched 0.16.7. | Hardening record. The comparison covers the inputs on the bench. |
| F-08 | The published CLI reached the inert recorder in two of three measured windows, as on 0.16.7. | Recorder boundary only. The unchanged component run was inconclusive. |
| F-09 | The four same-principal storage checks agreed with 0.16.7. | Same OS principal and synthetic data. |
| F-10 | The measured discovery and credential-bearing request controls agreed with the historical results. | The observation covers the tested redirects and direct controls. |
| F-11 | The recorded transport controls agreed, with zero cross-origin Bearer transfers observed in four transport windows. | Hardening record. The result covers the observed transport. |

| Series | Cases | PASS | FAIL | INCONCLUSIVE |
|---|---:|---:|---:|---:|
| Initial series | 18 | 13 | 2 | 3 |
| Cache R2 | 3 | 0 | 2 | 1 |
| Cache R3 | 3 | 1 | 2 | 0 |

The counts and per-case verdicts agree with the 19 November records. In the initial series, two events in one control occurred in a different order. The event set and verdict were unchanged. The 0.16.7 auxiliary checks were repeated alongside 0.17.1 in four groups per version. All three checks in each group agreed.

## F-08 component stop

The unchanged `five-f08` component run ended inconclusive. All five attempts returned a fixture `TypeError` before the recorder. Two nominal negative passes have no usable observation. A separate component run with an updated test double reached all five checks. It kept the new sign-in limit outside its scope. The full-CLI observation above is independent of that component run.

## Refresh retry after HTTP 400 invalid_request

In the separate refresh series, each of the three scenarios produced **one request on 0.16.7 and two on 0.17.1**. The second 0.17.1 request omitted `scope`. The recipient and credential types stayed the same in each scenario. Every request matched the fixture's synthetic refresh token and client secret. The same two off-policy cases failed and the expected-recipient control passed on both versions, preserving the F-02 recipient observation. The fixture returned `invalid_request` regardless of the presence of `scope`. The `invalid_scope` response and a successful retry were outside the series.

## Coverage limits

- `--authorization-server` and its effect on recipient selection or cache use.
- `--skip-issuer-metadata-validation` and its effect on validation or recipient selection.
- Mid-session callback readiness relative to the browser and the limit on unanswered automatic sign-in tabs.

Versions 0.16.8 and 0.17.0 were outside this comparison. The retained evidence is confined to the synthetic stand. No real browser, provider, or account was used.

## Artifacts and data

The npm archive SHA-256 is `c582f826f1442fc9e7b34440ebb86741e8aeb5a197a239a397bd7204a4b1e1f3`. The main bundle SHA-256 is `0ee4eed1bc21cc1b202cf119f0afda3f5336a28381ec34fc7b651b3d8b8bc18b`. The archive matched npm `dist.integrity`. Six procedure files accounted for 16 recorded version-pin substitutions in the main replay, and 889 dependency files matched the historical inventory.

[Default and control results](data/RESULTS.json) · [Refresh retry results](data/SCOPE-RETRY.json) · [Version pins](data/PIN-CHANGES.json) · [Environment parity](data/PARITY.json) · [File manifest](MANIFEST.json)

The JSON files project recorded verdicts, counts, presence indicators and source digests. Raw requests, captured values and executable procedures are outside this package.
