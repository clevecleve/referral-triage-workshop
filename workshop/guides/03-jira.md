# 3. Jira

1. Sign up for Jira (Free plan) at https://www.atlassian.com/software/jira/free and create **your own** site `[verify URL]`.
2. Create a project called **Referral Triage** with the key **RT**.
3. Create a test work item.
   Expected: it gets the key `RT-1`.

## Connect OpenCode to Jira

The Jira connection is already switched on in `opencode.json`; you only need to sign in, once.

4. Sign in to Atlassian from OpenCode:
   ```bash
   opencode mcp auth atlassian
   ```
   Expected: a browser opens; sign in and approve access.
5. Start the agent (`npm run agent`) and type: `Use Jira to read work item RT-1 and summarise it.`
   Expected: a summary of your test work item.
