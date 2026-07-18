import { githubChannel, defaultGitHubAuth } from "eve/channels/github";

export default githubChannel({
  botName: "eve-agent",
  // Hook into pull request comments to review code autonomously
  onComment: (ctx, comment) => ({ auth: defaultGitHubAuth(ctx) }),
  // Trigger autonomously when a PR is opened
  onPullRequest: (ctx, pr) => (pr.action === "opened" ? { auth: defaultGitHubAuth(ctx) } : null),
  // Optionally, you can trigger when a suite fails
  onCheckSuite: (ctx, suite) =>
    suite.action === "completed" &&
    suite.conclusion === "failure" &&
    suite.app.slug === "github-actions" &&
    suite.pullRequests.length > 0
      ? {
          auth: defaultGitHubAuth(ctx),
          context: [`Triage failed check suite ${suite.checkSuiteId} at ${suite.headSha}.`],
        }
      : null,
});
