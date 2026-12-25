import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Ho Ho Ho! <@${event.user}> came just in time to see Santa.`)
        }
    })
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack bot is running!');
})();

app.message('heidi', async({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`Did you call me, <@${message.user}>?`);
    }
});

app.command('/heidiecho', async ({ command, ack, respond}) => {
    await ack();
    await respond(`${command.text}`);
})

app.command('/heidiorpheus', async({ ack, say }) => {
    await ack();
    await say(`I love Orpheus! She's getting many gifts this year :3`);
})