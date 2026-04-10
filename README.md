# Creator Advisor

Enter your publication metrics – subscribers, open rate, conversion, churn – and get a clear diagnosis of your media business and your biggest lever right now.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/forkable-factory/creator-advisor&env=ANTHROPIC_API_KEY&envDescription=Your%20Anthropic%20API%20key&envLink=https://console.anthropic.com/)

## What It Does

Input your publication metrics. Claude analyses them against industry benchmarks and gives you a stage assessment (Early Traction / Growing / Monetising / Scaling), identifies your biggest lever, provides 3 specific recommendations, and a 30-day focus plan. Like having a media business advisor on speed dial.

## Quick Start

1. Click "Deploy with Vercel" above
2. Add your `ANTHROPIC_API_KEY` when prompted
3. Done – your instance is live

## Configure

Edit `config.js` to customise metric labels, benchmarks, and the AI system prompt for your specific platform.

## Run Locally

```bash
git clone https://github.com/forkable-factory/creator-advisor
cd creator-advisor
echo "ANTHROPIC_API_KEY=your-key-here" > .env.local
npx vercel dev
```

## Stack

- Vanilla HTML/CSS/JS (zero dependencies)
- Vercel serverless functions
- Claude API (Anthropic)

## Licence

MIT

---

Part of [Forkable Factory](https://github.com/forkable-factory) – physical products should be developed the way software is.

Built by [Roman Martins](https://romanmartins.com)
