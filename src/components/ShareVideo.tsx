import React, { useState, useEffect, useRef } from 'react';
import './ShareVideo.css';
import '@mux/mux-player';
import { Button } from '@/design-system/Button';
import { useIsMobile } from './useIsMobile';

  export const ShareVideo = ({
  playbackId = 'TkHkvWLD0099Ut1EWje02JJ3w3cePHNhfS8Kt9qeyMc00o',
  title = 'The Seeker',
  subtitle = 'One-of-a-kind recap of your Boomtown 2025',
  day = '6-10th August 2026',
  share = {
    url: "https://stream.mux.com/TkHkvWLD0099Ut1EWje02JJ3w3cePHNhfS8Kt9qeyMc00o",
    default: {
      text: "Boomtown 2025. This wasn’t just a festival — it was a story I got to live.",
      hashtags: [
        "Boomtown2025",
        "TheRipple",
        "RipplesBecomeAWave",
        "ThisWasMyMoment",
        "NotJustAMusicFestival"
      ]
    },
    short: {
      text: "This is what Boomtown 2025 felt like. 🎥 Watch it:",
      hashtags: ["Boomtown2025", "Unboxed"]
    }
  }
}) => {
  const isMobile = useIsMobile();
  const [copied, setCopied] = useState(false);
  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [showEndOverlay, setShowEndOverlay] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const hasStartedPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);

  const shareUrl = share.url;
  
  // Long message for native share and clipboard
  const fullMessage = `${share.default.text}\n\n${shareUrl}\n\n${share.default.hashtags.map(tag => `#${tag}`).join(' ')}`;
  
  // Short message for WhatsApp
  const shortMessage = `${share.short.text}\n\n${shareUrl}\n\n${share.short.hashtags.map(tag => `#${tag}`).join(' ')}`;
  const encodedShortMessage = encodeURIComponent(shortMessage);
  const whatsappUrl = `https://wa.me/?text=${encodedShortMessage}`;

  const shareWindowUrl = window.location.href; // o un prop con la landing final

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareWindowUrl)}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(share.default.text)}&url=${encodeURIComponent(shareWindowUrl)}&hashtags=${share.default.hashtags.join(',')}`;

  useEffect(() => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (!playerEl) return;

    // Ensure video doesn't autoplay and reset overlays
    playerEl.pause();
    setShowStartOverlay(true);
    setShowEndOverlay(false);
    
    // Reset flags
    hasStartedPlayingRef.current = false;
    hasEndedRef.current = false;
    
    const handlePlay = () => {
      hasStartedPlayingRef.current = true;
      hasEndedRef.current = false;
      setTimeout(() => setShowStartOverlay(false), 3000);
      
      // Force end overlay to appear after 10 seconds for testing
      setTimeout(() => {
        if (hasStartedPlayingRef.current && !hasEndedRef.current) {
          console.log('🎬 Test: Forcing end overlay after 10s');
          hasEndedRef.current = true;
          setShowEndOverlay(true);
          setShowStartOverlay(false);
        }
      }, 10000);
    };

    const handleEnded = () => {
      if (hasStartedPlayingRef.current && !hasEndedRef.current) {
        console.log('🎬 Video ended - showing end overlay');
        hasEndedRef.current = true;
        setShowEndOverlay(true);
        setShowStartOverlay(false);
      }
    };

    const handleTimeUpdate = () => {
      // Debug info
      if (hasStartedPlayingRef.current && !hasEndedRef.current) {
        console.log('🎬 Debug:', {
          currentTime: playerEl.currentTime,
          duration: playerEl.duration,
          paused: playerEl.paused,
          progress: playerEl.duration > 0 ? (playerEl.currentTime / playerEl.duration * 100).toFixed(1) + '%' : 'N/A'
        });
      }
      
      // Show end overlay when video is 70% complete (very aggressive)
      if (hasStartedPlayingRef.current && !hasEndedRef.current && playerEl.duration > 0 && !playerEl.paused && (playerEl.currentTime / playerEl.duration) >= 0.7) {
        console.log('🎬 Video 70% complete - showing end overlay');
        hasEndedRef.current = true;
        setShowEndOverlay(true);
        setShowStartOverlay(false);
      }
      
      // Also show end overlay when video is paused and has played for more than 1 second
      if (hasStartedPlayingRef.current && !hasEndedRef.current && playerEl.paused && playerEl.currentTime > 1) {
        console.log('🎬 Video paused after playing - showing end overlay');
        hasEndedRef.current = true;
        setShowEndOverlay(true);
        setShowStartOverlay(false);
      }
    };

    // Add event listeners
    playerEl.addEventListener('play', handlePlay);
    playerEl.addEventListener('ended', handleEnded);
    playerEl.addEventListener('timeupdate', handleTimeUpdate);
    
    // Mux-specific events
    playerEl.addEventListener('mediaended', handleEnded);
    playerEl.addEventListener('mediaend', handleEnded);
    
    // Cleanup function
    return () => {
      playerEl.removeEventListener('play', handlePlay);
      playerEl.removeEventListener('ended', handleEnded);
      playerEl.removeEventListener('timeupdate', handleTimeUpdate);
      playerEl.removeEventListener('mediaended', handleEnded);
      playerEl.removeEventListener('mediaend', handleEnded);
    };
  }, []);



  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: fullMessage });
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
    if (playerEl) {
      playerEl.currentTime = 0; // Reset to beginning
      // Wait a moment for the player to handle the time change before playing
      setTimeout(() => {
        playerEl.play().catch(e => console.warn('Play failed:', e));
      }, 100);
      setShowEndOverlay(false); // Hide end overlay
      setShowStartOverlay(false); // Don't show start overlay again
      
      // Reset the flags for the next play
      setTimeout(() => {
        hasStartedPlayingRef.current = true;
        hasEndedRef.current = false;
      }, 200);
    }
  };

  const handlePlayClick = () => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    playerEl?.play();
  };

  // Reusable components
  const BoomtownLogo = () => (
    <div className="boomtown-logo">
      <img src="https://cdn.prod.website-files.com/66fbea41b5ef08dc592dbf06/6717a40580fdca6799380fed_6717896f0c8ec95d58462c85_Chapter%20Logo%20%2B%20Lightning%20Symbol%20Square%404x%201.avif" alt="Boomtown" />
    </div>
  );

  const VideoPlayer = () => (
    <div className="share-box" ref={playerRef}>
      {React.createElement('mux-player', {
        'stream-type': 'on-demand',
        'metadata-video-title': title,
        'metadata-viewer-user-id': 'guest',
        'playback-id': playbackId,
        poster: `https://image.mux.com/${playbackId}/thumbnail.jpg`,
        autoplay: false,
        muted: false,
        playsinline: true,
        preload: 'metadata',
        controls: false,
        style: { aspectRatio: '9 / 16', width: '100%', borderRadius: '16px' },
      })}
      {showStartOverlay && (
        <div className="overlay start" onClick={handlePlayClick}>
          <svg xmlns="http://www.w3.org/2000/svg" 
              className="lucide lucide-play" 
              viewBox="0 0 24 24" fill="none" 
              stroke="currentColor" strokeWidth="2" 
              strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </div>
      )}
      {showEndOverlay && (
        <div className="overlay end">
          <div className="overlay-buttons">
            <Button variant="secondary" onClick={handleReplay}>
              Watch again
            </Button>
            <Button variant="primary" onClick={handleShare}>Share this moment</Button>
          </div>
        </div>
      )}

    </div>
  );

  const ShareActions = () => (
    <div className="share-actions">
      <Button 
        variant="primary" 
        onClick={handleShare} 
        id="cta-share-mobile" 
        size="small"
      >
        Share
      </Button>
      <Button 
        variant="secondary" 
        href={`https://stream.mux.com/${playbackId}/video.mp4`} 
        download id="cta-share-download" 
        size="small">
        Download
      </Button>
      <Button
          variant="secondary"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="cta-share-whatsapp"
          size="small"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            <path d="M16.003 3.003A13 13 0 003 16.004c0 2.298.59 4.43 1.621 6.308L3 29l6.844-1.566A13.005 13.005 0 1016.003 3.003zm7.512 18.582c-.315.886-1.83 1.712-2.51 1.825-.64.103-1.426.146-2.295-.146-.53-.17-1.213-.39-2.095-.763-3.692-1.598-6.104-5.519-6.287-5.776-.184-.257-1.5-2-1.5-3.813s.95-2.7 1.29-3.062c.34-.362.74-.453.986-.453.246 0 .493.006.708.013.228.008.533-.086.835.638.315.743 1.074 2.566 1.17 2.753.097.187.161.424.03.682-.13.257-.195.418-.383.64-.187.223-.393.497-.563.668-.187.187-.38.39-.16.768.221.377.983 1.62 2.112 2.627 1.454 1.293 2.682 1.69 3.06 1.88.38.19.6.16.826-.097.228-.257.945-1.105 1.2-1.484.26-.375.496-.307.834-.183.34.127 2.164 1.02 2.537 1.204.375.185.622.275.71.427.088.154.088.89-.226 1.776z" />
          </svg>
        </Button>
        <Button
            variant="secondary"
            href={xShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-share-x"
            size="small"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 3H4c-.6 0-1 .4-1 1v16c0 .6.4 1 1 1h16c.6 0 1-.4 1-1V4c0-.6-.4-1-1-1zM8.7 16h-1.6l2.6-3.7-2.3-3.3h1.7l1.5 2.3 1.6-2.3h1.5l-2.3 3.2 2.4 3.8h-1.6l-1.7-2.5L8.7 16zm7.5-8h-1.2l-2.5 4.3L14 16h1.2l-1.5-2.6 2.5-4.4z"/>
            </svg>
          </Button>

          <Button
            variant="secondary"
            href={facebookShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-share-facebook"
            size="small"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.5 9.9v-7H8v-2.9h2.5v-2.2c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.3.2 2.3.2v2.6h-1.3c-1.3 0-1.7.8-1.7 1.6v1.7H17l-.5 2.9h-2.2v7C18.3 21.1 22 17 22 12z"/>
            </svg>
          </Button>
      <Button 
        variant="secondary" 
        onClick={copyToClipboard} 
        id="cta-share-clipboard" 
        size="small"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
        {copied ? 'Copied!' : ''}
      </Button>

    </div>
  );

  const HeroContent = () => (
    <>
      <BoomtownLogo />
      <p className="hero-day">{day}</p>
      <h1 className="hero-title">{title}</h1>
      <p className="hero-subtitle">{subtitle}</p>
    </>
  );

  return (
    <div className={`hero-video-container ${isMobile ? 'mobile' : 'desktop'}`}>
      {isMobile ? (
        <>
          <HeroContent />
          <div className="share-video-container">
            <VideoPlayer />
          </div>
          <ShareActions />
        </>
      ) : (
        <>
          <div className="share-video-container">
            <VideoPlayer />
          </div>
          <div className="hero-inner">
            <HeroContent />
            <ShareActions />
          </div>
        </>
      )}
    </div>
  );
};