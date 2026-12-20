# Shared whale-rice rankings backend

Local development, from the project root:

```powershell
node backend/dev.mjs
```

The server binds `127.0.0.1:8787`. The default journal is
`backend/data/events.ndjson`, excluded from Git. `BOARD_PORT` and `BOARD_FILE`
override the local port and disk journal. No cloud credentials are needed locally.

The HTTP interface accepts routes both with and without `/api`:

- `POST /accounts/register`: `{nickname}`. Returns 201 with `{profile:{id,nickname},scores}`.
  The normalized nickname is unique without regard to letter case. Conflicts return 409.
- `POST /accounts/login`: `{nickname}`. Returns the same account and scores to
  any browser that enters the nickname. Unknown nicknames return 404.
- `GET /accounts/:id`: returns the account and its current scores.
- `POST /accounts/:id/runs`: `{runId,distance,rice,tokens}`. `runId` is a lowercase
  UUIDv4. The first submission of each run ID adds one game and its rice and
  tokens, and updates the best distance and rice. Retries return the current scores.
- `GET /accounts/leaderboard?board=distance|rice&page=1&pageSize=50`: rankings for
  the nickname accounts. Each score response includes `played`, `maxDistance`,
  `maxRice`, `totalRice`, and `totalTokens`.

Nickname access has no password or secret. Anyone who knows the nickname can
open the account and submit runs to it. Account events and legacy events share
the journal. A frontend rollback can still use the legacy routes, but an older
backend cannot read a journal after account events have been written.

Legacy routes:

- `POST /profiles`: `{nickname}`; authenticates browser-generated
  `Bearer UUID.TOKEN`, returns `{playerId,nickname}`. The UUID is lowercase v4;
  the token is 64 lowercase hex characters. The server stores only SHA256(token).
- `POST /scores`: `{played,maxDistance,maxRice,totalRice,totalTokens}` with the
  same credential. These are cumulative best snapshots, not deltas. Every field
  merges with its stored maximum. The response is `{playerId,...mergedScores}`.
- `GET /leaderboard?board=distance|rice&page=1&pageSize=50`: independent best
  distance and best single-run rice boards, competition ranks and pagination.
- `GET /health`: checks that the journal can be read and folded.
- `DELETE /profiles`: permanently tombstones the authenticated player ID and
  removes it from both public boards. Repeating deletion is harmless. A deleted
  ID cannot register or submit scores again; create a new ID to play again.

The optional comma-separated `BOARD_ALLOWED_ORIGINS` replaces the default origin
allowlist, for either the local server or FC. Defaults allow the production site
and localhost/127.0.0.1 Vite ports 5173 and 5174. Requests without Origin are allowed.
Bodies are limited to 4096 UTF8 bytes. Errors do not disclose persistence details.

The FC adapter leaves `Access-Control-*` headers to FC's built-in gateway to
avoid duplicate origins on custom domains. The service still checks the configured
Origin allowlist before accepting a request. The local server emits its own CORS
headers. Include real `Access-Control-Request-Method` and
`Access-Control-Request-Headers` when testing the deployed OPTIONS preflight.

## Function Compute package

Keep this directory as `backend/` and the parent's nickname validator as
`shared/nickname.mjs`; retain their relative paths in the ZIP. Include
`backend/node_modules/` installed by `npm ci --omit=dev --ignore-scripts` inside
`backend/`. Use the exported `handler` from `backend/index.mjs` with Node.js20;
the expected handler setting is `backend/index.handler` (confirm at deployment).
Do not include a `.env` file, local data, or permanent credentials.

Required environment: `BOARD_BUCKET`. Optional configuration:

| Variable | Default |
| --- | --- |
| `BOARD_KEY` | `events.ndjson` |
| `BOARD_REGION` | `oss-cn-hongkong` |
| `BOARD_ENDPOINT` | `https://oss-cn-hongkong-internal.aliyuncs.com` (derived from region) |
| `BOARD_ALLOWED_ORIGINS` | production origin plus the four local development origins |

FC uses `context.credentials.accessKeyId`, `accessKeySecret` and `securityToken`;
the last is supplied to ali-oss as `stsToken`. The client enables V4 signing and
is recreated per invocation, so warm instances do not retain old role credentials.
The fixed private OSS object needs `oss:GetObject` and `oss:PutObject` for append.
Use a private Standard bucket and scope policy to that exact object. AppendObject
creates an Appendable object, with explicit `private` ACL on initial creation;
do not initialize the journal with a normal PutObject upload.

The journal reads data and byte position from one GET. Position conflicts return
to the transaction loop, which rereads and recalculates the mutation. There is no
PutObject replacement, If-Match dependency, or bucket listing. Each request reads
and folds the full log; this is suitable for the initial small leaderboard. Plan
compaction or incremental reads when the log grows. `/health` verifies read
access; a register/submit/public-read/delete smoke test verifies write access too.

Scores come from the browser and historical local best values can be imported.
This service validates inputs and credential ownership; it does not verify game
replays or provide competitive anti-cheat guarantees.
