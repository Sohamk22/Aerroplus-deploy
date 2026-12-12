'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { X } from 'lucide-react';

export function ShareModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (isOpen && !element.open) {
      setFeedback('');
      setUrl(window.location.href);
      element.showModal();
      if (canvas.current) {
        QRCode.toCanvas(canvas.current, window.location.href, { width: 178 }).catch(() => {
          setFeedback('QR code unavailable. You can still copy the link.');
        });
      }
    } else if (!isOpen && element.open) {
      element.close();
    }
  }, [isOpen]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback('Link copied.');
    } catch {
      setFeedback('Copy the link from the text field.');
    }
  }

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="share-title" className="panel share-dialog">
      <div className="share-title">
        <h2 id="share-title">Share AeroPlus</h2>
        <button className="secondary" aria-label="Close" onClick={onClose}><X size={18} aria-hidden="true" /></button>
      </div>
      <p>Scan the QR code or copy this page’s link.</p>
      <canvas ref={canvas} aria-label="QR code for this page" role="img" />
      <input aria-label="Share link" readOnly value={url} onFocus={(event) => event.target.select()} />
      <button className="secondary" onClick={copyLink}>Copy link</button>
      <p role="status">{feedback}</p>
    </dialog>
  );
}
