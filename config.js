// config.js — Edit this file to customise for your platform
const CONFIG = {
  name: 'Creator Advisor',
  tagline: 'Know what to do next',
  platformName: 'your platform',

  metrics: {
    subscribers: { label: 'Total subscribers', required: true },
    growth: { label: 'Monthly growth rate (%)', benchmark: '3–8%' },
    openRate: { label: 'Email open rate (%)', benchmark: '28–45%' },
    conversion: { label: 'Free-to-paid conversion (%)', benchmark: '2–5%' },
    churn: { label: 'Monthly paid churn (%)', benchmark: '1–3%' },
    postsPerMonth: { label: 'Posts per month', hint: 'How often do you publish?' },
    mrr: { label: 'Monthly recurring revenue ($)', required: false }
  },

  ai: {
    model: 'claude-sonnet-4-6',
    maxTokens: 1200,
    systemPrompt: 'You are a senior media business advisor specialising in independent newsletter and publication businesses.'
  }
};

if (typeof module !== 'undefined') module.exports = { CONFIG };
