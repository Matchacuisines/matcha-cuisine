Matchi Bot Integration 🍵

This folder documents the integration between the Matcha Cuisine website and the existing Matchi Discord bot.

The existing bot is hosted on Wispbyte. The website and bot remain separate applications.

Integration goals

* Connect website order workflows with the existing Discord ticket system.
* Preserve existing bot commands and functionality.
* Keep Discord role permissions and staff-only actions protected.
* Support secure communication between the website and bot.
* Avoid duplicate tickets, orders, or integration events.
* Keep private credentials outside the repository.

Existing bot requirements

Before implementing bot changes, inspect the existing bot source code and confirm:

* The language, framework, and entry point.
* How order tickets are created and managed.
* How ticket channels, transcripts, and staff permissions work.
* Which commands and events are already implemented.
* How configuration and environment variables are loaded.
* How the bot is deployed and restarted on Wispbyte.

The website repository does not currently contain the existing bot’s implementation. Do not assume that a command, event, or ticket feature exists until it has been verified.

Integration architecture

The website uses a server-side API endpoint for Discord member integration:

POST /api/integrations/discord/member

The website endpoint and bot must be reviewed together before connecting them. Confirm the request authentication, payload format, expected response, and failure handling from the actual source code.

Do not send private integration credentials to the browser.

Security requirements

* Store bot tokens, Discord client secrets, and integration secrets in server-side environment variables.
* Never commit real credentials to Git.
* Authenticate integration requests and reject invalid signatures or credentials.
* Validate request payloads before processing them.
* Prevent unauthorized users from triggering staff-only actions.
* Avoid logging tokens, secrets, or unnecessary personal information.
* Handle retries safely to prevent duplicate operations.

Configuration

Use the environment variable names documented in the repository’s environment examples.

Configure secrets in the appropriate hosting environment:

* Cloudflare: website-side environment variables and secrets.
* Wispbyte: existing bot environment variables and secrets.

Do not copy private credentials into this README or other source files.

Implementation order

1. Inspect the existing Matchi bot source.
2. Document its actual commands, ticket workflow, permissions, and configuration.
3. Review the website’s Discord integration endpoint and authentication helper.
4. Agree on the request and response formats between the two applications.
5. Implement the smallest compatible bot-side change.
6. Test authentication, permissions, failures, and duplicate requests.
7. Verify that existing bot functionality still works.

Important

Do not replace the existing bot, create a duplicate bot, or change its hosting setup as part of this integration without explicit approval.