import { Client } from 'eve/client';
import { resolve } from 'path';

/**
 * Standalone Eve Agent Script
 * Points to the live URL and the Exe=order66 local directory.
 */
async function main() {
  console.log("Initializing Eve Client...");
  
  // Connect to the local Eve dev server running the agent
  const client = new Client({ url: 'http://localhost:3000' });
  
  try {
    await client.health();
    console.log("Connected to Eve agent.");
  } catch (error) {
    console.error("Failed to connect to Eve agent. Is 'npx eve dev' running?");
    process.exit(1);
  }

  const session = client.session();
  
  const targetUrl = 'https://agent-skill-marketplace.vercel.app/marketplace';
  const localRepo = resolve(process.env.HOME || '/Users/villain', 'Documents/Exe=order66');
  
  console.log(`Instructing Eve Agent to audit:`);
  console.log(`- Live URL: ${targetUrl}`);
  console.log(`- Local Repo: ${localRepo}`);

  const iterator = await session.send({
    text: `Execute the 'audit' skill to analyze UX, A11y, visual hierarchy, usability (Rage-Clicks, Dead-Ends), and performance for:\n` +
          `Live URL: ${targetUrl}\n` +
          `Local Repo: ${localRepo}\n\n` +
          `Use 'web-design-reviewer' and 'web-coder' skills to make a markdown artifact (eve_audit_report.md) and automatically apply code fixes.`
  });

  for await (const message of iterator) {
    if (message.type === 'text') {
      process.stdout.write(message.text);
    }
  }
}

main().catch(console.error);
