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
   You should see `{"ok":true,"service":"ThaiPath Talk","keySet":true,...}`.
6. Put that address in `server/url.txt` (one line) and push. The next build uses it.

## Optional

* **Use a different model:** add a variable `MODEL` (type Text) with a Gemini model id from AI Studio. The default is `gemini-flash-latest`.
* **Change your key:** create a new key in AI Studio, replace `GEMINI_KEY` in Cloudflare, then delete the old key in AI Studio. The app doesn't need rebuilding.

## Limits

* On Google's free tier, all learners share your project's daily allowance. When it runs out, Talk says "Ploy has reached today's free limit". It works again after the daily reset.
* The server only accepts requests that come from the ThaiPath app and are a sensible size. Lessons, review and the word list never use it.
