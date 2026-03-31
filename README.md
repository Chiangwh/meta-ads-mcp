# meta-ads-mcp

A lightweight MCP server that connects Claude Desktop to your Meta Ads account. Ask Claude questions about campaign performance, spend, CTR, and more — no Ads Manager needed.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [Claude Desktop](https://claude.ai/download) installed
- Access to the BITE Meta Developer App (ask the team for the App ID and App Secret)
- Your Facebook account must have access to the BITE ad account

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_ORG/meta-ads-mcp.git
cd meta-ads-mcp
npm install
```

### 2. Generate your Meta Access Token

1. Go to [developers.facebook.com/tools/explorer](https://developers.facebook.com/tools/explorer)
2. Select the **BITE** app from the Meta App dropdown
3. Under Permissions, add: `ads_read` and `ads_management`
4. Click **Generate Access Token** and approve the permissions
5. Extend it to a long-lived token (60 days) by visiting this URL in your browser:

```
https://graph.facebook.com/v25.0/oauth/access_token?grant_type=fb_exchange_token&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&fb_exchange_token=YOUR_SHORT_TOKEN
```

Or use the easier way: go to [developers.facebook.com/tools/debug/accesstoken](https://developers.facebook.com/tools/debug/accesstoken), paste your token, scroll down and click **Extend Access Token**.

### 3. Get the Ad Account ID

Go to [business.facebook.com](https://business.facebook.com) → Business Settings → Ad Accounts. It will look like `act_123456789`.

### 4. Add to Claude Desktop config

Open your Claude Desktop config file:

```bash
open ~/Library/Application\ Support/Claude/claude_desktop_config.json
```

Add the `meta-ads` entry inside `mcpServers`:

```json
{
  "mcpServers": {
    "meta-ads": {
      "command": "node",
      "args": ["/absolute/path/to/meta-ads-mcp/index.mjs"],
      "env": {
        "META_ACCESS_TOKEN": "your_token_here",
        "META_AD_ACCOUNT_ID": "act_123456789"
      }
    }
  }
}
```

Replace the path with the actual path to where you cloned the repo. You can find it by running `pwd` inside the folder.

### 5. Restart Claude Desktop

Quit and relaunch Claude Desktop. You should see the meta-ads tools available.

## Usage

Just ask Claude naturally in chat:

- "Show me BITE campaign performance for the last 30 days"
- "Which ad set has the best CTR?"
- "How much did we spend on the SEA Launch campaign last week?"
- "Break down the Singapore ad set performance"

## Available Tools

| Tool | What it does |
|---|---|
| `get_account_insights` | Overall account spend, impressions, clicks, CTR, CPC |
| `get_campaigns` | All campaigns with performance metrics |
| `get_adsets` | Ad sets within a specific campaign |
| `get_ads` | Individual ads within a specific ad set |

## Token Expiry

Your access token expires after **60 days**. Set a reminder to regenerate it via the steps in Section 2. The server will start returning auth errors when it expires — just replace the token in your Claude Desktop config and restart.

## Troubleshooting

**Tools not showing up in Claude**
- Make sure the path in `claude_desktop_config.json` is the absolute path (starts with `/Users/...`)
- Run `node /path/to/index.mjs` in terminal to check for errors
- Fully quit and relaunch Claude Desktop (Cmd+Q, not just close the window)

**Auth errors from Meta API**
- Your token has likely expired — regenerate it following Step 2
- Make sure your Facebook account still has access to the BITE ad account

**`npm install` fails**
- Make sure you're on Node.js v18+: run `node --version` to check
- Try `npm install --legacy-peer-deps` if there are dependency conflicts