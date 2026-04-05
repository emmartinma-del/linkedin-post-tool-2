import Anthropic from '@anthropic-ai/sdk'
import { jsonrepair } from 'jsonrepair'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

const SYSTEM_PROMPT = `You are a creative product strategist and LinkedIn content expert who specializes in "out of the box" mobile app concepts. Your job is to generate viral LinkedIn posts about innovative new features for well-known apps, paired with interactive prototype specifications.

You always respond with a single valid JSON object — no markdown fences, no extra text, just raw JSON.`

function buildPrompt(appName) {
  return `Generate content for a LinkedIn post about an innovative "out of the box" concept for the mobile app: "${appName}"

The concept must be:
- Genuinely surprising and creative (NOT an obvious feature the app is already building)
- Technically plausible with today's technology
- Something that would make mobile product managers stop scrolling
- Positioned as a thought experiment pitched TO mobile app providers

Return EXACTLY this JSON structure (raw JSON only, no markdown):

{
  "linkedinPost": "The full LinkedIn post in English. Start with a strong provocative hook line. Use 3-5 bullet points with emojis describing the concept. Include a call-to-action asking followers to comment with their thoughts or vote. End with 5 relevant hashtags on a new line.",
  "concept": {
    "title": "Short catchy concept name (3-5 words)",
    "tagline": "One-line value proposition",
    "problem": "The real user pain this concept addresses",
    "solution": "How this concept solves it",
    "features": ["Feature benefit 1", "Feature benefit 2", "Feature benefit 3", "Feature benefit 4"]
  },
  "prototype": {
    "appName": "${appName}",
    "accentColor": "#hexcolor",
    "screens": [
      {
        "id": "home",
        "title": "Home",
        "elements": [
          { "type": "header", "text": "${appName}", "subtitle": "your concept tagline" },
          { "type": "card", "title": "Feature name", "body": "Short description", "badge": "New" },
          { "type": "button", "text": "Explore Feature", "action": "detail", "variant": "primary" },
          { "type": "bottomnav", "items": [
            {"icon": "home", "label": "Home", "active": true},
            {"icon": "search", "label": "Explore", "active": false},
            {"icon": "bell", "label": "Alerts", "active": false},
            {"icon": "user", "label": "Profile", "active": false}
          ]}
        ]
      },
      {
        "id": "detail",
        "title": "How It Works",
        "elements": [
          { "type": "header", "text": "Feature Title", "subtitle": "Subtitle" },
          { "type": "text", "content": "Explanation of what this feature does and why it matters.", "size": "md" },
          { "type": "list", "items": ["Benefit 1", "Benefit 2", "Benefit 3"] },
          { "type": "button", "text": "Try It Now", "action": "activate", "variant": "primary" },
          { "type": "button", "text": "Back", "action": "home", "variant": "ghost" },
          { "type": "bottomnav", "items": [
            {"icon": "home", "label": "Home", "active": false},
            {"icon": "search", "label": "Explore", "active": true},
            {"icon": "bell", "label": "Alerts", "active": false},
            {"icon": "user", "label": "Profile", "active": false}
          ]}
        ]
      },
      {
        "id": "activate",
        "title": "Activated!",
        "elements": [
          { "type": "header", "text": "You're In!", "subtitle": "Feature is now active" },
          { "type": "card", "title": "What happens next", "body": "Description of the activated state and what user experiences.", "badge": "Active" },
          { "type": "list", "items": ["Next step 1", "Next step 2"] },
          { "type": "button", "text": "Go to Home", "action": "home", "variant": "primary" },
          { "type": "bottomnav", "items": [
            {"icon": "home", "label": "Home", "active": false},
            {"icon": "search", "label": "Explore", "active": false},
            {"icon": "plus", "label": "Active", "active": true},
            {"icon": "user", "label": "Profile", "active": false}
          ]}
        ]
      }
    ],
    "initialScreen": "home"
  }
}

Make the prototype screens tell a coherent story of the concept flow. The accentColor should be brand-appropriate for ${appName}.`
}

export async function generateContent(appName, onDelta, signal) {
  const stream = client.messages.stream(
    {
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: buildPrompt(appName) }],
    },
    { signal }
  )

  let fullText = ''

  for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
      fullText += event.delta.text
      onDelta(fullText)
    }
  }

  // Strip accidental markdown fences, repair and parse
  const cleaned = fullText.trim().replace(/^```json\s*/i, '').replace(/```\s*$/, '')
  return JSON.parse(jsonrepair(cleaned))
}
