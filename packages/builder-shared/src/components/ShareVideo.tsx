import { Button } from '../design-system/Button';
import { Icon } from '../design-system/Icons';
import '@mux/mux-player';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import './ShareVideo.css';

export const ShareVideo = ({
  playbackId,
  title,
  subtitle,
  day,
  share
}: {
  playbackId: string;
  title: string;
  subtitle: string;
  day: string;
  share: {
    url: string;
    default: {
      text: string;
      hashtags: string[];
    };
    short: {
      text: string;
      hashtags: string[];
    };
  };
}) => {
  // Defensive checks to avoid empty tokens
  const safeHashtags = (arr: string[] = []) => Array.isArray(arr) ? arr.filter(Boolean) : [];
  const encodeHashtags = (arr: string[]) => encodeURIComponent(safeHashtags(arr).map(tag => `#${tag}`).join(' '));

  const videoUrls = {
    highQualityVideo: `https://stream.mux.com/${playbackId}/highest.mp4`,
    animatedGif: `https://image.mux.com/${playbackId}/animated.gif?width=320`,
    shareUrl: share.url,
    currentPageWithText: `${window.location.href}?text=${encodeURIComponent(share.short?.text || '')}&hashtags=${encodeHashtags(share.short?.hashtags)}`,
    longFormMessage: `${share.default?.text || ''}\n\n${share.url}\n\n${safeHashtags(share.default?.hashtags).map(tag => `#${tag}`).join(' ')}`,
    shortFormMessage: `${share.short?.text || ''}\n${window.location.href}\n${safeHashtags(share.short?.hashtags).map(tag => `#${tag}`).join(' ')}`
  };

  const [copySuccess, setCopySuccess] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const hasStartedPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);
  const [showPlayerMessage, setShowPlayerMessage] = useState(false);
  const uiPollRef = useRef<number | null>(null);
  const uiTimeoutRef = useRef<number | null>(null);

  // CHANGE: gate real user gesture + arm player lazily
  const userStartedRef = useRef(false);            // 👈 nuevo flag

  const handlePlayClick = useCallback(() => {
    userStartedRef.current = true;
  
    const el = playerRef.current?.querySelector('mux-player') as HTMLMuxPlayerElement | null;
    if (!el) {
      console.error('❌ Player element not found');
      return;
    }
  
    // Tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'video_play', {
        event_category: 'Video',
        event_action: 'Play',
        event_label: `Share Video: ${title}`
      });
    }

    const mediaEl: HTMLMediaElement = el.media ?? (el as unknown as HTMLMediaElement);
    mediaEl.play?.()
      .catch((err: unknown) => {
        console.error('❌ play failed', err);
        userStartedRef.current = false;
      });
  }, [title]);

  // ===== Event Handlers for the video player =====
  useEffect(() => {
    const el = playerRef.current?.querySelector('mux-player') as HTMLMuxPlayerElement | null;
    if (!el) return;
  
    hasStartedPlayingRef.current = false;
    hasEndedRef.current = false;
  
    try {
      el.pause?.();
      if (typeof el.currentTime === 'number') el.currentTime = 0;
    } catch (e) {
      console.warn('Failed to pause/reset on mount', e);
    }
  
    const handleEnded = () => {
      if (hasStartedPlayingRef.current && !hasEndedRef.current) {
        if (typeof gtag !== 'undefined') {
          gtag('event', 'video_complete', {
            event_category: 'Video',
            event_action: 'Complete',
            event_label: `Video Complete: ${title}`
          });
        }
        hasEndedRef.current = true;
      }
    };
  
    const onPause = () => {
      if (
        hasStartedPlayingRef.current &&
        !hasEndedRef.current &&
        typeof el.currentTime === 'number' &&
        typeof el.duration === 'number' &&
        el.currentTime >= el.duration - 0.1
      ) {
        handleEnded();
      }
    };
  
    el.addEventListener('play', handlePlayClick);
    el.addEventListener('loadstart', () => {
      setShowPlayerMessage(false);
    });
    el.addEventListener('ended', handleEnded);
    el.addEventListener('mediaended', handleEnded);
    el.addEventListener('mediaend', handleEnded);
    el.addEventListener('pause', onPause);

    const checkUiVisible = () => {
      const rect = el.getBoundingClientRect();
      const hasSize = rect.width > 50 && rect.height > 50;
      const hasShadow = !!(el as Element).shadowRoot;
      const isVisible = getComputedStyle(el).display !== 'none';
      if (hasSize && hasShadow && isVisible) {
        setShowPlayerMessage(false);
        if (uiTimeoutRef.current !== null) {
          window.clearTimeout(uiTimeoutRef.current);
          uiTimeoutRef.current = null;
        }
        if (uiPollRef.current !== null) {
          window.clearInterval(uiPollRef.current);
          uiPollRef.current = null;
        }
        return true;
      }
      return false;
    };

    if (!checkUiVisible()) {
      uiPollRef.current = window.setInterval(checkUiVisible, 200) as unknown as number;
      uiTimeoutRef.current = window.setTimeout(() => {
        if (!checkUiVisible()) setShowPlayerMessage(true);
      }, 3000);
    }

    return () => {
      el.removeEventListener('play', handlePlayClick);
      el.removeEventListener('ended', handleEnded);
      el.removeEventListener('mediaended', handleEnded);
      el.removeEventListener('mediaend', handleEnded);
      el.removeEventListener('pause', onPause);
      if (uiPollRef.current !== null) {
        window.clearInterval(uiPollRef.current);
        uiPollRef.current = null;
      }
      if (uiTimeoutRef.current !== null) {
        window.clearTimeout(uiTimeoutRef.current);
        uiTimeoutRef.current = null;
      }
      setShowPlayerMessage(false);
    };
  }, [handlePlayClick, title]);

  // ===== Share Handlers for Sharing the video =====
  const handleShareVideo = async () => {
    if (navigator.share && navigator.canShare) {
      try {
        const response = await fetch(videoUrls.highQualityVideo);
        const blob = await response.blob();
        const file = new File([blob], 'boomtown-recap.mp4', { type: 'video/mp4' });
        const shareData = { title, text: videoUrls.longFormMessage, files: [file] };
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return;
        }
      } catch (error) {
        console.log('Native share with video failed, falling back to text only:', error);
      }
    }
    if (navigator.share) {
      try { await navigator.share({ text: videoUrls.longFormMessage }); }
      catch (e) { console.warn('❌ Share canceled', e); }
    }
  };

  const handleUnifiedShare = (platform?: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'share', {
        event_category: 'Share',
        event_action: 'Click',
        event_label: `Share Video: ${platform || 'Native'} - ${title}`
      });
    }

    const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobileDevice) {
      handleShareVideo();
    } else {
      const encodedMessage = encodeURIComponent(videoUrls.shortFormMessage);
      const currentUrl = window.location.href;
      const facebookUrl = encodeURIComponent(currentUrl);
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${facebookUrl}`;

      switch (platform) {
        case 'whatsapp': {
          const whatsappText = videoUrls.shortFormMessage;
          const encodedWhatsappText = encodeURIComponent(whatsappText);
          window.open(`https://wa.me/?text=${encodedWhatsappText}`, '_blank');
          break;
        }
        case 'twitter':
        case 'x':
          window.open(`https://twitter.com/intent/tweet?text=${encodedMessage}`, '_blank');
          break;
        case 'facebook':
          window.open(facebookShareUrl, '_blank', 'width=600,height=400');
          break;
        case 'instagram':
          copyToClipboard();
          break;
        default:
          if (navigator.share) navigator.share({ text: videoUrls.shortFormMessage });
          else copyToClipboard();
      }
    }
  };

  const handleDownload = () => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'download', {
        event_category: 'Video',
        event_action: 'Download',
        event_label: `Download Video: ${title}`
      });
    }

    const filename = 'boomtown-2025.mp4';

    fetch(videoUrls.highQualityVideo)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return response.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        link.style.display = 'none';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => { URL.revokeObjectURL(blobUrl); }, 100);
      })
      .catch(error => {
        console.error('❌ Download failed:', error);
        window.open(videoUrls.highQualityVideo, '_blank');
      });
  };

  const copyToClipboard = async () => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'copy', {
        event_category: 'Share',
        event_action: 'Copy',
        event_label: `Copy Video Link: ${title}`
      });
    }
    try {
      await navigator.clipboard.writeText(videoUrls.shortFormMessage);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (e) {
      console.warn('❌ Copy failed', e);
    }
  };

  // ===== Reusable components =====
  const BoomtownLogo = () => (
    <div className="boomtown-logo">
      <img src="https://cdn.prod.website-files.com/66fbea41b5ef08dc592dbf06/6717a40580fdca6799380fed_6717896f0c8ec95d58462c85_Chapter%20Logo%20%2B%20Lightning%20Symbol%20Square%404x%201.avif" alt="Boomtown" />
    </div>
  );

  const Badge = () => (
    <div className="share-video-container-badge">
      Your Boomtown Unboxed
    </div>
  );

  const closeBottomSheet = (sourceEl?: HTMLElement) => {
    try {
      const container = sourceEl?.closest?.('.share-dropdown-container')
        || document.querySelector('.share-dropdown-container');
      const triggerButton = (container?.querySelector('button') as HTMLButtonElement | null);
      triggerButton?.blur();
      (document.activeElement as HTMLElement | null)?.blur?.();
    } catch (e) {
      console.warn('Failed to close bottom sheet', e);
    }
  };

  const VideoPlayer = () => (
    <div>
      <div className="video-wrapper" ref={playerRef}>
        {React.createElement('mux-player', {
          'stream-type': 'on-demand',
          'metadata-video-title': title,
          'metadata-viewer-user-id': 'guest',
          'playback-id': playbackId,
          poster: `${import.meta.env.PROD ? '.' : ''}/boomtown/images/boomtown_video_bg.png`,
          playsinline: true,
          'webkit-playsinline': true,
          preload: 'none',
          download: true,
          style: { aspectRatio: '9 / 16', width: '100%', borderRadius: '16px' },
        })}
      </div>
      {showPlayerMessage && (
        <div className="failure-message">
          <div style={{ fontSize: "20px", lineHeight: 1.3, fontWeight: 700, marginBottom: "12px" }}>
            We couldn't load the video.
          </div>
          <div style={{ fontSize: "14px", lineHeight: 1.5, opacity: 0.9, marginBottom: "24px" }}>
            This can happen with ad blockers or restricted networks
          </div>
          <div className="share-action">
            <Button
              variant="secondary"
              size="small"
              onClick={handleDownload}
              id="cta-share-download"
              data-event-category="Video"
              data-event-action="Click"
              data-event-label="Download Video Button"
            >
              <Icon name="Download" />
            </Button>
            <div style={{ fontSize: "16px", color: "var(--color-content-80)" }}>Download Video</div>
          </div>
        </div>
      )}
    </div>
  );

  const ShareActions = () => (
    <div className="share-actions-container">
      <div className="share-actions-inner-buttons">
        <div className="share-action">
          <div className="share-dropdown-container">
            <Button 
              variant="primary" 
              size="small" 
              tabIndex={0}
              id="cta-share-dropdown"
              data-event-category="Share"
              data-event-action="Click"
              data-event-label="Share Video Dropdown"
            >
              <Icon name="Share" />
              <BottomSheet />
            </Button>
            <div style={{ display: 'none' }}></div>
            <div className="share-dropdown">
              <div className="share-dropdown-item" id="cta-share-facebook" onClick={() => handleUnifiedShare('facebook')}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </div>
              <div className="share-dropdown-item" id="cta-share-x" onClick={() => handleUnifiedShare('x')}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-label="X (formerly Twitter)" role="img">
                  <path fill="currentColor" d="M18.15 2H21.5l-7.02 8.01L22 22h-5.4l-4.38-6.5L7.7 22H2.5l7.8-8.84L2 2h5.4l4.07 6.07L18.15 2z"/>
                </svg>
              </div>
              <div className="share-dropdown-item" id="cta-share-whatsapp" onClick={() => handleUnifiedShare('whatsapp')}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 11.5a9.5 9.5 0 1 0-17.6 5.7L3 21l3.9-1a9.5 9.5 0 0 0 14.1-8.5z" />
                  <path d="M16.5 15.5c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a7.5 7.5 0 0 1-2.2-2 8.7 8.7 0 0 1-1.2-2c-.1-.3 0-.4.1-.6.1-.1.2-.3.4-.5s.2-.4.3-.6c.1-.2 0-.4-.1-.6l-1-2.4c-.1-.3-.3-.3-.6-.3h-.8c-.3 0-.7.1-1 .4s-.8.9-.8 2.1.9 2.5 1.1 2.7c.1.2 1.9 3 4.5 4.1.6.2 1 .4 1.4.5.6.2 1.1.1 1.5.1.5 0 1.5-.6 1.7-1.1s.2-1 0-1.1z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="action-label">SHARE</div>
        </div>

        <div className="share-action">
          <Button 
            variant="secondary" 
            size="small" 
            onClick={handleDownload} 
            id="cta-share-download"
            data-event-category="Video"
            data-event-action="Click"
            data-event-label="Download Video Button"
          >
            <Icon name="Download" />
          </Button>
          <div className="action-label">DOWNLOAD</div>
        </div>

        <div className="share-action">
          <Button
            variant="secondary"
            size="small"
            onClick={copyToClipboard}
            id="cta-share-clipboard"
            data-event-category="Share"
            data-event-action="Click"
            data-event-label="Copy Video Link Button"
          >
            {copySuccess ? (
              <Icon name="Check" />
            ) : (
              <Icon name="Copy" />
            )}
          </Button>
          <div className="action-label">COPY</div>
        </div>  
      </div>
    </div>
  );

  const BottomSheet = () => (
    <div className="bottom-sheet-overlay">
      <div className="bottom-sheet">
        <div className="bottom-sheet-handle"></div>
        <div className="bottom-sheet-content">
          <div className="bottom-sheet-header">
            <h3>Unbox</h3>
            <div
              className='bottom-sheet-close'
              role="button"
              tabIndex={0}
              onClick={(e) => closeBottomSheet(e.currentTarget as HTMLElement)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
                  e.preventDefault();
                  closeBottomSheet(e.currentTarget as HTMLElement);
                }
              }}
            >
              <Icon name='X' />
            </div>
          </div>
          <div className='bottom-sheet-content-inner'>
            <div className='bottom-sheet-title-box'>
                <img src={`${import.meta.env.PROD ? '.' : ''}/boomtown/images/boomtown_logo_eye.png`} alt="Boomtown" className='bottom-sheet-title-box-image' />
              <h1 className='bottom-sheet-title-box-title'>Your Boomtown story is ready to ripple across the world!</h1> 
             </div>
             <p className='bottom-sheet-download-box-text'>
             Tag us and use <span>#BoomtownUnboxed  #Boomtown #BangGoesNormal</span> so we can follow your story.
              </p>
            <div className='bottom-sheet-download-box'>
              <Button 
                variant="secondary" 
                onClick={() => handleUnifiedShare()}
                id="cta-share-bottom-sheet"
                data-event-category="Share"
                data-event-action="Click"
                data-event-label="Share Video Bottom Sheet CTA"
              >
               SHARE
              </Button>
              <div className='spacer-xxl'></div>
              <div className='spacer-lg'></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const HeroContent = () => (
    <>
      <div className="show-mobile">
        <ShareActions />
      </div>

      <BoomtownLogo />
      <p className="hero-day">{day}</p>
      <h1 className="hero-title">{title}</h1>
      <div className="spacer-md"></div>
      <p className="hero-subtitle">{subtitle}</p>

      <div className="show-desktop">
        <ShareActions />
      </div>
    </>
  );

  return (
    <>
      <div 
        className="hero-video-container"
        data-event-category="Video"
        data-event-action="View"
        data-event-label={`Share Video: ${title}`}
      >
        <div className="share-video-container">
          <Badge />
          <VideoPlayer />
        </div>
        <div className="hero-inner">
          <HeroContent />
        </div>
        <BottomSheet />
      </div>
    </>
  );
};
