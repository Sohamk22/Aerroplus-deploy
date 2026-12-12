import { Share2, Wind } from 'lucide-react';

export function Navbar({ onShare }: { onShare: () => void }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <div className="wordmark"><span><Wind size={19} aria-hidden="true" /></span>AeroPlus</div>
        <button className="secondary share-button" onClick={onShare}>
          <Share2 size={16} aria-hidden="true" /> Share
        </button>
      </div>
    </header>
  );
}
