# Speed-Demon 🎭

A smart automation helper designed to cut down the time it takes to secure tickets for popular shows at Jaunais Rīgas Teātris (JRT). 

## What This Project Solves
* **Skip the Login Loop:** Logging into a Google account during a high-demand ticket drop is a bottleneck. This tool logs you in once securely on your local machine and saves your session so you are already authenticated when the tickets drop.
* **Instant Redirection Handoff:** The second the script jumps from JRT to the ticketing platform (`bilesuparadize.lv`), it instantly hands control over to a new tab without losing speed or context.

---

## How It Works (Project Operation)

1. **The Setup:** The engine launches a Chrome browser and heads straight to the JRT "repertuārs" page.
2. **The Search:** It looks for the specific performance you set in your `framework.config.ts` (e.g., `targetPerformance: 'Lai Dievs stāv tev klāt, tu, nabaga cietēj!'`) and clicks into it.
3. **The Hover & Click:** It targets the first upcoming date that isn't sold out, hovers to reveal the hidden purchase button, clicks it, and intercepts the redirect to `bilesuparadize.lv`.

> [!IMPORTANT]
> **First Run (User Takeover):** 
> If this is your first time running the script, the automation will pause on the Biļešu Paradīze page. Click **"Pierakstīties"**, choose your Google sign-in method, and log in completely. Playwright will automatically save your session data inside the local `/automation_profile` folder.

4. **The Speed-Demon Run:** 
   On all future runs, Chrome uses your saved login session automatically. When the ticket pool opens, the script races through JRT, bounces to Biļešu Paradīze, instantly clicks the **"Pirkt biļetes"** button, and halts. 
   
   **The only thing left for you to do is select your seats and check out!**

---

## Folder Structure

```text
├── tests/
│   └── dynamic_purchase.spec.ts  # The main automation script handling the browser logic
├── framework.config.ts           # Config file where you set your target play name
├── automation_profile/           # (Local-Only) Hidden folder that stores your login cookies
├── playwright.config.ts          # Global Playwright execution parameters
└── README.md                     # This documentation file
```

## System setup guide
1. Clone the repository to your local machine.
2. Open your terminal in the project directory and install the project dependencies:
```Bash
npm install
```
3. Install the Chrome browser binaries for Playwright:
```Bash
npx playwright install chrome
```
4. Run the automation engine in open desktop (headed) mode:
```Bash
npx playwright test --project=e2e_chromium --headed
```

---

## Disclaimer & Pro-Tip

[!TIP]
If your primary goal is absolute maximum speed to beat a massive ticket drop, you are much better off scraping/finding the direct event URL on bilesuparadize.lv ahead of time and pointing a script directly there, skipping the JRT site entirely.

This repository was developed strictly for educational research, quality assurance testing, and UI capability evaluation. It does not perform unattended or fully automated ticket scalping, nor does it attempt to bypass secure user gates or bot detection mechanisms. All processing halts safely at checkout to allow manual human completion.

---