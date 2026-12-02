# ThaiPath Talk server (Cloudflare Worker + Google Gemini)

This small server lets the ThaiPath app talk to Google Gemini without putting your API key inside the app.
Your key is stored only in Cloudflare, as a secret.

## Set it up (about 10 minutes, on a computer)

1. Sign in at **dash.cloudflare.com**. A free account is enough.
2. Open **Workers & Pages** and create a new **Worker**. Start from the "Hello World" example.
   Name it `thaipath-talk` and deploy it.
3. Click **Edit code**. Delete everything in the editor, paste the whole of `worker.js` from this folder, then click **Deploy**.
4. Go to the worker's **Settings › Variables and Secrets** and add a variable:
   * Type: **Secret**
   * Name: `GEMINI_KEY`
   * Value: your Gemini API key
   Save, then deploy if Cloudflare asks you to.
5. Open the worker's address in a browser, for example `https://thaipath-talk.<your-name>.workers.dev`.
   You should see `{"ok":true,"service":"ThaiPath Talk","version":3,...}`.
6. Put that address in `server/url.txt` (one line) and push. The next build uses it.

## Optional

* **Use a different model:** add a variable `MODELS` (type Text) with Gemini model ids from AI Studio, comma-separated, in the order to try them.
* **Change the limits:** add Text variables `DEVICE_DAILY` (default 60 replies per device per day), `IP_DAILY` (default 150 per network per day) or `DEVICE_MINUTE` (default 8 per device per minute).
* **Change your key:** create a new key in AI Studio, replace `GEMINI_KEY` in Cloudflare, then delete the old key in AI Studio. The app doesn't need rebuilding.

## Limits

* On Google's free tier, all learners share your project's daily allowance. When it runs out, Talk says "Ploy has reached today's free limit". It works again after the daily reset.
* The server writes Ploy's instructions itself. The app only sends the situation, the learner's level and language, and the chat (each message is cut to 280 characters, only the last 12 are used). So the server can't be used as a general-purpose Gemini for other prompts.
* Daily limits per device and per network stop one person from using up everyone's allowance. They are counted with Cloudflare's cache, so they are best-effort and counted per Cloudflare data centre, and they don't work in the dashboard's preview pane, only on the deployed worker.
* Lessons, review and the word list never use the server.
* `node test/worker-test.mjs` checks the server's refusals and limits with a fake Gemini.

## Updating from version 2

Version 3 changes how the app talks to the server, so update both:
1. Paste the new `worker.js` into the Cloudflare editor and click **Deploy**. Your `GEMINI_KEY` stays as it is.
2. Then install the new app version. Until learners update, older app versions show an error in Talk; everything else keeps working.
