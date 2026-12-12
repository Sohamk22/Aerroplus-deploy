import { AQI_GUIDE_URL, CAQM_URL, DELHI_LIVE_URL, DELHI_SAMPLE } from './city-data';

export interface DemoAnswer {
  title: string;
  body: string;
  link?: { label: string; href: string };
}

const topics = [
  {
    question: 'What does the sample AQI mean?',
    variants: ['what is aqi', 'what is the sample aqi', 'explain the example aqi'],
    title: 'Reading the sample AQI',
    body: `The illustrative Delhi AQI is ${DELHI_SAMPLE.aqi}. On the U.S. EPA scale, 101–150 is “unhealthy for sensitive groups.” The sample uses PM2.5 as its main pollutant. Delhi’s official dashboard uses India’s AQI scale.`,
    link: { label: 'Read the U.S. EPA scale', href: AQI_GUIDE_URL },
  },
  {
    question: 'How do I check Delhi’s live AQI?',
    variants: ['delhi aqi', "delhi's aqi", "what's the current aqi in delhi", 'what is the current aqi in delhi', 'current aqi', 'live aqi', 'what is the aqi today'],
    title: 'Where to check live readings',
    body: 'This prototype uses a fixed Delhi example. For current conditions, open the official dashboard and check the station nearest you, its last update time, and the reported AQI category.',
    link: { label: 'Open Delhi’s live AQI dashboard', href: DELHI_LIVE_URL },
  },
  {
    question: 'How would AQI affect outdoor plans?',
    variants: ['is it safe to go outside today', 'can i go for a run', 'can i run outside', 'outdoor activity'],
    title: 'Planning outdoor activity',
    body: 'Start with the latest local reading and its health advisory. When the advisory recommends reducing prolonged or strenuous activity, a shorter outing or an indoor option may make sense. The sample cannot tell you whether it is safe to go outside today.',
    link: { label: 'Check current Delhi conditions', href: DELHI_LIVE_URL },
  },
  {
    question: 'What is PM2.5?',
    variants: ['explain pm2.5', 'what does pm2.5 mean'],
    title: 'Fine particle pollution',
    body: 'PM2.5 describes particles that are 2.5 micrometres across or smaller. PM2.5 concentration is measured in micrograms per cubic metre. AQI is an index that translates pollutant measurements into categories that are easier to interpret.',
    link: { label: 'Learn how AQI works', href: AQI_GUIDE_URL },
  },
  {
    question: 'What is GRAP?',
    variants: ['explain grap', 'what is the current grap stage', 'what measures are authorities taking'],
    title: 'Delhi’s graded response plan',
    body: 'The Graded Response Action Plan describes measures that authorities can activate as air pollution worsens across Delhi-NCR. This demo does not track active stages or restrictions. Check CAQM’s latest orders for measures in force.',
    link: { label: 'Check official CAQM orders', href: CAQM_URL },
  },
] satisfies Array<DemoAnswer & { question: string; variants: string[] }>;

function normalize(question: string) {
  return question.toLowerCase().replace(/’/g, "'").replace(/[?!]+$/, '').trim().replace(/\s+/g, ' ');
}

export const SUGGESTED_QUESTIONS = topics.map(({ question }) => question);

export function generateOfflineAnswer(question: string): DemoAnswer {
  const normalized = normalize(question.trim());
  return topics.find((topic) =>
    [topic.question, ...topic.variants].some((prompt) => normalize(prompt) === normalized)
  ) ?? {
    title: 'Try a supported question',
    body: 'This Delhi demo uses predefined replies. Try one of the suggested questions for the sample AQI, live-reading sources, outdoor planning, PM2.5, or GRAP.',
  };
}
