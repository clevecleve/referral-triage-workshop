# Guide 3: Plane + OpenCode

**Goal:** a [Plane](https://plane.so) project to hold your work items (Plane is like Jira, but open source), and optionally OpenCode connected to it, so the agent can read a work item directly.

**Time:** about 10 minutes.

> **Never put patient data in Plane.** Work items hold the feature spec only. Plane Cloud is run by a US company on US-based infrastructure. Plane can also be self-hosted, if you need it onshore.

---

## Part A: set up Plane

### 1. Get a workspace
- **If your facilitator sent you an invite:** accept it and sign in. `[TBC: workshop workspace]`
- **Otherwise:** sign up at [app.plane.so](https://app.plane.so) and create a workspace.

### 2. Note your workspace slug
The slug is the part of the address after `app.plane.so/`. For example, in `https://app.plane.so/riverside-demo/` the slug is **`riverside-demo`**.

### 3. Create a project
Create a project called **Referral Triage**. Its work items get identifiers like `RT-1`, `RT-2`.

### Check it works
Create a test work item. It appears with an identifier such as `RT-1`. ✅

**You can stop here.** In the workshop, you can always copy a work item's text and paste it into OpenCode. Part B is optional.

---

## Part B (optional): let OpenCode read your work items

OpenCode connects to Plane through Plane's **MCP server** (MCP is a standard way to give AI agents access to tools).

### 1. Create a personal access token
In Plane, open **Profile settings → Personal Access Tokens** (in some versions, **Workspace settings → API tokens**) and create a token. **Copy it now**: it's only shown once.

### 2. Add it to `.env`
Open `.env` and fill in:

```
PLANE_API_KEY=<your token>
PLANE_WORKSPACE_SLUG=<your workspace slug>
```

### 3. Turn on the Plane connection
Open `opencode.json`, find the `"plane"` section under `"mcp"`, and change:

```json
"disabled": true
```

to:

```json
"disabled": false
```

Save the file.

### 4. Restart the agent
In the agent terminal, quit OpenCode (Ctrl+C), then run `npm run agent` again.

### Check it works
In OpenCode, type:

```
Use Plane to read work item RT-1 and summarise it.
```

The agent should fetch and summarise your test work item. ✅

You'll be asked to approve the tool call, as with any other action.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "Unauthorized" from Plane | Check `PLANE_API_KEY` in `.env` (no spaces), or create a new token. |
| "Workspace not found" | Check `PLANE_WORKSPACE_SLUG`: just the slug, not the full address. |
| The agent doesn't mention Plane | Check `"disabled": false` in `opencode.json` and restart `npm run agent`. |
| Still stuck | Skip Part B: copy the work item text from Plane and paste it into OpenCode. |
