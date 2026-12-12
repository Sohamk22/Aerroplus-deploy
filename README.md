# AeroPlus

AeroPlus is a Delhi-only air quality prototype built with Next.js, React and TypeScript. It shows how a guided chatbot can help people interpret the Air Quality Index and find official information.

[Open the prototype](https://aeropulse-plum.vercel.app/)

## What you can try

- Ask a suggested question or type a supported variant. The assistant explains the sample AQI, PM2.5, outdoor planning, and Delhi-NCR’s Graded Response Action Plan (GRAP).
- Explore the seven-day sample AQI series and the hypothetical filtration calculator.
- Open [Delhi’s official live AQI dashboard](https://aqi.delhi.gov.in/live) for station readings and [CAQM](https://caqm.nic.in/) for official GRAP orders.

## Data and limitations

The Delhi AQI of 146 and the seven-day series are fixed examples retained from the original prototype. They use [U.S. EPA AQI categories](https://www.airnow.gov/aqi/aqi-basics/), which differ from the categories on Delhi’s official dashboard. They are neither measured readings nor forecasts.

The assistant matches a small set of prompts and variants to predefined replies in the browser. Unsupported questions receive a prompt to try a supported topic. Conversations reset on reload. The app does not collect location, call an AQI or AI service, track active restrictions, or give personalised advice. The filtration calculator estimates throughput and particle capture from its displayed assumptions.

## Local development

Use Node.js and npm. No API credentials or environment variables are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Before deployment, run `npm run lint` and `npm run build`, then use `npm start` to verify the production build.

## Possible next steps

- Integrate a verified station-level feed with timestamps, source attribution, and explicit unavailable and stale-data states.
- Add a backend for dynamic Q&A grounded in verified sources, with citations and clear handling for questions it cannot answer.
- Add forecast support only when a validated forecast source is available, and distinguish it from observations.
