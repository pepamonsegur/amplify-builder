import React, { useState, useEffect, useRef } from 'react';
import './ShareVideo.css';
import '@mux/mux-player';
import { Button } from '@/design-system/Button';
import { useIsMobile } from './useIsMobile';

export const ShareVideo = ({
  playbackId = 'TkHkvWLD0099Ut1EWje02JJ3w3cePHNhfS8Kt9qeyMc00o',
  title = 'Unboxed: The Seeker',
  message = 'This moment was mine — watch it unfold ✨',
  hashtags = ['Boomtown2025', 'Unboxed', 'RipplesBecomeAWave'],
}) => {
  const isMobile = useIsMobile();
  const [copied, setCopied] = useState(false);
  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [showEndOverlay, setShowEndOverlay] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const shareUrl = `https://stream.mux.com/${playbackId}`;
  const fullMessage = `${message}\n\n${shareUrl}\n\n${hashtags.map(tag => `#${tag}`).join(' ')}`;
  const encodedMessage = encodeURIComponent(fullMessage);
  const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;

  useEffect(() => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (!playerEl) return;

    setShowStartOverlay(true);

    const handlePlay = () => {
      setTimeout(() => setShowStartOverlay(false), 3000);
      setShowEndOverlay(false);
    };

    const handleEnded = () => {
      setShowEndOverlay(true);
    };

    playerEl.addEventListener('play', handlePlay);
    playerEl.addEventListener('ended', handleEnded);
    return () => {
      playerEl.removeEventListener('play', handlePlay);
      playerEl.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: fullMessage, url: shareUrl });
      } catch (e) {
        console.warn('❌ Share canceled', e);
      }
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn('❌ Copy failed', e);
    }
  };

  const handleReplay = () => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    playerEl?.play();
  };

  const ShareActions = () => (
    <div className="share-actions">
      <Button variant="primary" onClick={handleShare} id="cta-share-mobile">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
          <path d="M4 12v-2a4 4 0 014-4h2" />
          <path d="M20 12v2a4 4 0 01-4 4h-2" />
          <polyline points="16 6 20 2 16 6 12 2" />
          <polyline points="8 18 4 22 8 18 12 22" />
        </svg>
        Share via Mobile
      </Button>
      <Button variant="secondary" href={whatsappUrl} target="_blank" rel="noopener noreferrer" id="cta-share-whatsapp" className="button-white">
        <svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor" style={{ marginRight: 8 }}>
          <path d="M16.003 3.003A13..." />
        </svg>
        Share on WhatsApp
      </Button>
      <Button variant="secondary" onClick={copyToClipboard} id="cta-share-clipboard">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
        {copied ? 'Copied!' : 'Copy message'}
      </Button>
      <Button variant="secondary" href={`https://stream.mux.com/${playbackId}/video.mp4`} download id="cta-share-download" className="button-white">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download Video
      </Button>
    </div>
  );

  return (
    <div className={`hero-video-container ${isMobile ? 'mobile' : 'desktop'}`}>
      {isMobile ? (
        <>
          <div className="boomtown-logo">
            <img src="https://cdn.prod.website-files.com/66fbea41b5ef08dc592dbf06/6717a40580fdca6799380fed_6717896f0c8ec95d58462c85_Chapter%20Logo%20%2B%20Lightning%20Symbol%20Square%404x%201.avif" alt="Boomtown" />
          </div>
          <h1 className="hero-title">{title}</h1>
          <p className="hero-message">{message}</p>
          <div className="share-video-container">
            <div className="share-box" ref={playerRef}>
              {React.createElement('mux-player', {
                'stream-type': 'on-demand',
                'metadata-video-title': title,
                'metadata-viewer-user-id': 'guest',
                'playback-id': playbackId,
                poster: `https://image.mux.com/${playbackId}/thumbnail.jpg`,
                autoplay: true,
                muted: false,
                playsinline: true,
                style: { aspectRatio: '9 / 16', width: '100%', borderRadius: '16px' },
              })}
              {showStartOverlay && <div className="overlay start">A one-of-a-kind recap of your journey — created by your own interactions</div>}
              {showEndOverlay && (
                <div className="overlay end">
                  <p>This was your moment. Ready to share it?</p>
                  <div className="overlay-buttons">
                    <button className="button-white" onClick={handleReplay}>Watch again</button>
                    <Button variant="primary" onClick={handleShare}>Share this moment</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <ShareActions />
        </>
      ) : (
        <>
          <div className="share-video-container">
            <div className="share-box" ref={playerRef}>
              {React.createElement('mux-player', {
                'stream-type': 'on-demand',
                'metadata-video-title': title,
                'metadata-viewer-user-id': 'guest',
                'playback-id': playbackId,
                poster: `https://image.mux.com/${playbackId}/thumbnail.jpg`,
                autoplay: true,
                muted: false,
                playsinline: true,
                style: { aspectRatio: '9 / 16', width: '100%', borderRadius: '16px' },
              })}
              {showStartOverlay && <div className="overlay start">A one-of-a-kind recap of your journey — created by your own interactions</div>}
              {showEndOverlay && (
                <div className="overlay end">
                  <p>This was your moment. Ready to share it?</p>
                  <div className="overlay-buttons">
                    <button className="button-white" onClick={handleReplay}>Watch again</button>
                    <Button variant="primary" onClick={handleShare}>Share this moment</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="hero-inner">
            <div className="boomtown-logo">
              <img src="https://cdn.prod.website-files.com/66fbea41b5ef08dc592dbf06/6717a40580fdca6799380fed_6717896f0c8ec95d58462c85_Chapter%20Logo%20%2B%20Lightning%20Symbol%20Square%404x%201.avif" alt="Boomtown" />
            </div>
            <h1 className="hero-title">{title}</h1>
            <p className="hero-message">{message}</p>
            <ShareActions />
          </div>
        </>
      )}
    </div>
  );
};