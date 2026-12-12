import { Activity, BookOpen, MessageCircle } from 'lucide-react';

const tabs = [
  { id: 'assistant', label: 'Assistant', icon: MessageCircle },
  { id: 'airquality', label: 'Sample AQI', icon: Activity },
  { id: 'insights', label: 'Clean air', icon: BookOpen },
] as const;

export type NavTab = typeof tabs[number]['id'];

export function BottomNav({ activeTab, onTabChange }: {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}) {
  return (
    <nav className="section-nav" aria-label="Explore AeroPlus">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button key={id} aria-pressed={activeTab === id} aria-controls={`${id}-panel`} onClick={() => onTabChange(id)}>
          <Icon size={17} aria-hidden="true" /> {label}
        </button>
      ))}
    </nav>
  );
}
