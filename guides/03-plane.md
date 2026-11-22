# 3. Plane

1. Sign up at https://app.plane.so and create a workspace.
2. Note your workspace slug: the part of the address after `app.plane.so/`.
3. Create a project called **Referral Triage**.
4. Create a test work item.
   Expected: it gets an ID like `RT-1`.

## Optional: connect OpenCode to Plane

5. Create a personal access token `[verify location: Profile settings → Personal Access Tokens, or Workspace settings → API tokens]`. Copy it.
6. In `.env`, fill in:
   ```
   PLANE_API_KEY=<your token>
   PLANE_WORKSPACE_SLUG=<your workspace slug>
   ```
7. In `opencode.json`, under `"plane"`, change `"disabled": true` to `"disabled": false`.
8. Restart the agent (Ctrl+C, then `npm run agent`).
9. In OpenCode, type: `Use Plane to read work item RT-1 and summarise it.`
   Expected: a summary of your test work item.
