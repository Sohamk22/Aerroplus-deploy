'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { BottomNav, NavTab } from '@/components/BottomNav';
import { AssistantView } from '@/components/views/AssistantView';
import { AirQualityView } from '@/components/views/AirQualityView';
import { InsightsView } from '@/components/views/InsightsView';
import { ShareModal } from '@/components/ShareModal';
import { DELHI_LIVE_URL } from '@/lib/city-data';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<NavTab>('assistant');
  const [isShareOpen, setShareOpen] = useState(false);

  return (
    <>
      <Navbar onShare={() => setShareOpen(true)} />
      <main className="shell">
        <div className="intro">
          <div className="location"><MapPin size={16} aria-hidden="true" /> Delhi, India</div>
          <h1>Delhi air quality</h1>
          <p>Explore what the Air Quality Index means with a sample dataset and guided Q&amp;A.</p>
        </div>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        <div id="assistant-panel" hidden={activeTab !== 'assistant'}>
          <AssistantView onShowSample={() => setActiveTab('airquality')} />
        </div>
        <div id="airquality-panel" hidden={activeTab !== 'airquality'}>
          <AirQualityView />
        </div>
        <div id="insights-panel" hidden={activeTab !== 'insights'}>
          <InsightsView />
        </div>
        <footer className="prototype-note">
          <p>Prototype with illustrative data and predefined replies. Live monitoring and dynamic Q&amp;A require API integration and additional backend development.</p>
          <a href={DELHI_LIVE_URL}>Official Delhi readings <ArrowUpRight size={15} aria-hidden="true" /></a>
        </footer>
      </main>
      <ShareModal isOpen={isShareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
