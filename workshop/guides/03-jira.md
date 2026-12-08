# 3. Jira

1. Sign up for Jira (Free plan) at https://www.atlassian.com/software/jira/free and create **your own** site `[verify URL]`.
2. Create a project called **Referral Triage** with the key **RT**.
3. Create a test work item.
   Expected: it gets the key `RT-1`.

## Optional: connect OpenCode to Jira

4. In `opencode.json`, under `"atlassian"`, change `"disabled": true` to `"disabled": false`.
5. Sign in to Atlassian from OpenCode:
   ```bash
   opencode mcp auth atlassian
   ```
   Expected: a browser opens; sign in and approve access `[verify]`.
6. Check the connection:
   ```bash
   opencode mcp list
   ```
   Expected: `atlassian` is connected (not "needs authentication").
7. Start the agent (`npm run agent`) and type: `Use Jira to read work item RT-1 and summarise it.`
   Expected: a summary of your test work item.
