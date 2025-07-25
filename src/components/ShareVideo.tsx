import React, { useState, useEffect, useRef } from 'react';
import './ShareVideo.css';
import '@mux/mux-player';
import { Button } from '@/design-system/Button';
import { Icon } from '@/design-system/Icons';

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
  
  // ===== URL CONFIGURATION =====
  const videoUrls = {
    highQualityVideo: `https://stream.mux.com/${playbackId}/high.mp4`,
    animatedGif: `https://image.mux.com/${playbackId}/animated.gif?width=320`,
    thumbnailImage: `https://image.mux.com/${playbackId}/thumbnail.jpg`,
    shareUrl: share.url,
    currentPageWithText: `${window.location.href}?text=${encodeURIComponent(share.short.text)}&hashtags=${encodeURIComponent(share.short.hashtags.map(tag => `#${tag}`).join(' '))}`,
    longFormMessage: `${share.default.text}\n\n${share.url}\n\n${share.default.hashtags.map(tag => `#${tag}`).join(' ')}`,
    shortFormMessage: `${share.short.text}\n${window.location.href}\n${share.short.hashtags.map(tag => `#${tag}`).join(' ')}`
  };

  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const hasStartedPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);

  const handlePlayClick = () => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (playerEl) {
      console.log('🎬 Play button clicked');
      // Remove muted attribute to unmute
      playerEl.removeAttribute('muted');
      // Set volume to ensure audio is enabled
      playerEl.volume = 1;
      // Small delay to ensure mux-player is ready
      setTimeout(() => {
        playerEl.play().then(() => {
          console.log('🎬 Video started playing');
          setShowStartOverlay(false);
        }).catch((error: unknown) => {
          console.error('❌ Failed to play video:', error);
        });
      }, 100);
    } else {
      console.error('❌ Player element not found');
    }
  };

  // ===== Event Handlers for the video player =====
  useEffect(() => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (!playerEl) return;

    // Reset overlays on mount
    setShowStartOverlay(true);
    
    // Reset flags
    hasStartedPlayingRef.current = false;
    hasEndedRef.current = false;
    
    // Ensure video is paused on mount
    playerEl.pause();
    
    const handlePlay = () => {
      hasStartedPlayingRef.current = true;
      hasEndedRef.current = false;
      setShowStartOverlay(false);
    };

    const handleEnded = () => {
      console.log('🎬 handleEnded called', { hasStartedPlaying: hasStartedPlayingRef.current, hasEnded: hasEndedRef.current });
      if (hasStartedPlayingRef.current && !hasEndedRef.current) {
        console.log('🎬 Video ended');
        hasEndedRef.current = true;
        setShowStartOverlay(false);
      }
    };

    // Add event listeners
    playerEl.addEventListener('play', handlePlay);
    playerEl.addEventListener('ended', handleEnded);
    
    // Mux-specific events
    playerEl.addEventListener('mediaended', handleEnded);
    playerEl.addEventListener('mediaend', handleEnded);
    playerEl.addEventListener('ended', handleEnded);
    playerEl.addEventListener('pause', () => {
      // Check if video ended naturally
      if (hasStartedPlayingRef.current && !hasEndedRef.current && playerEl.currentTime >= playerEl.duration - 0.1) {
        handleEnded();
      }
    });
    
    // Cleanup function
    return () => {
      playerEl.removeEventListener('play', handlePlay);
      playerEl.removeEventListener('ended', handleEnded);
      playerEl.removeEventListener('mediaended', handleEnded);
      playerEl.removeEventListener('mediaend', handleEnded);
      playerEl.removeEventListener('pause', () => {});
    };
  }, []);

  // ===== Share Handlers for Sharing the video =====
  const handleShareVideo = async () => {
    if (navigator.share && navigator.canShare) {
      try {
        // Try to share with video file
        const response = await fetch(videoUrls.highQualityVideo);
        const blob = await response.blob();
        const file = new File([blob], 'boomtown-recap.mp4', { type: 'video/mp4' });
        
        const shareData = {
          title: title,
          text: videoUrls.longFormMessage,
          files: [file]
        };
        
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return;
        }
      } catch (error) {
        console.log('Native share with video failed, falling back to text only:', error);
      }
    }
    
    // Fallback to text-only sharing
    if (navigator.share) {
      try {
        await navigator.share({ text: videoUrls.longFormMessage });
      } catch (e) {
        console.warn('❌ Share canceled', e);
      }
    }
  };

  const handleUnifiedShare = (platform?: string) => {
    const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobileDevice) {
      // Mobile with native share: Try video first, then GIF, then text
      handleShareVideo();
    } else {
      // Desktop or no native share: Use platform-specific URLs
      const encodedMessage = encodeURIComponent(videoUrls.shortFormMessage);
      
      const currentUrl = window.location.href;
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}&quote=${encodeURIComponent(share.short.text)}`;
      const timestamp = Date.now();
      const facebookUrlWithCacheBust = `${facebookShareUrl}&t=${timestamp}&refresh=1`;
      
      switch (platform) {
        case 'whatsapp':
          window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
          break;
        case 'twitter':
        case 'x':
          window.open(`https://twitter.com/intent/tweet?text=${encodedMessage}`, '_blank');
          break;
        case 'facebook':
          // Facebook needs a proper URL to share, so we'll use a fixed Boomtown URL
          window.open(facebookUrlWithCacheBust, '_blank');
          break;
        case 'instagram':
          // Instagram doesn't support direct sharing via URL, so we'll copy to clipboard
          copyToClipboard();
          break;
        default:
          // Generic share - try native first, then copy to clipboard
          if (navigator.share) {
            navigator.share({ text: videoUrls.shortFormMessage });
          } else {
            setShowBottomSheet(true);
          }
      }
    }
  };

  const handleShareButtonClick = () => {
    setShowBottomSheet(true);
  };

  const handleCloseBottomSheet = () => {
    setShowBottomSheet(false);
  };

  const handleDownload = () => {
    const filename = 'boomtown-2025.mp4';
  
    // Always force download regardless of device
    fetch(videoUrls.highQualityVideo)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.blob();
      })
      .then(blob => {
        // Crear URL del blob
        const blobUrl = URL.createObjectURL(blob);
        
        // Crear link de descarga
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        link.style.display = 'none';
        link.rel = 'noopener noreferrer';
        
        // Agregar al DOM, hacer click y limpiar
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Limpiar el blob URL después de un delay
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
        }, 100);
      })
      .catch(error => {
        console.error('❌ Download failed:', error);
        // Fallback: abrir en nueva pestaña
        window.open(videoUrls.highQualityVideo, '_blank');
      });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(videoUrls.shortFormMessage);
      setCopySuccess(true);
      // Revert back to copy icon after 2 seconds
      setTimeout(() => {
        setCopySuccess(false);
      }, 2000);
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

  const VideoPlayer = () => (
    <div className="share-box" ref={playerRef}>
      {React.createElement('mux-player', {
        'stream-type': 'on-demand',
        'metadata-video-title': title,
        'metadata-viewer-user-id': 'guest',
        'playback-id': playbackId,
        poster: videoUrls.thumbnailImage,
        autoplay: false,
        playsinline: true,
        preload: 'none',
        download: true,
        style: { aspectRatio: '9 / 16', width: '100%', borderRadius: '16px' },
      })}
      {showStartOverlay && (
        <div className="overlay start" onClick={handlePlayClick}>
          <img 
            src="/assets/images/boomtown_video_bg.png" 
            alt="Boomtown" 
            className="overlay-image"
          />
          <div className="overlay-content">
          <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="48"
              height="48"
              fill="currentColor"
            >
              <polygon points="6,4 20,12 6,20 6,4" />
            </svg>
          </div>
        </div>
      )}

    </div>
  );

  const ShareActions = () => (
    <div className="share-actions-container">
      <div className="share-actions-inner-buttons">
        <Button variant="primary" size="small" onClick={() => handleUnifiedShare()}>
          <Icon name="Share" />
        </Button>
        <Button variant="secondary" size="small" onClick={handleDownload} id="cta-share-download">
          <Icon name="Download" />
        </Button>
        <Button variant="secondary" size="small" onClick={() => handleUnifiedShare('whatsapp')} id="cta-share-whatsapp">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 32 32">
            <path d="M16.001 3.2a12.8 12.8 0 0 0-11.04 19.2L3.2 28.8l6.48-1.76A12.8 12.8 0 1 0 16 3.2zm0 23.04a10.24 10.24 0 0 1-5.184-1.408l-.368-.208-3.84 1.056 1.056-3.712-.24-.384a10.242 10.242 0 1 1 8.576 4.656zm5.92-7.36c-.32-.16-1.888-.928-2.176-1.04-.288-.112-.496-.16-.704.16s-.8 1.04-.992 1.248c-.176.192-.352.224-.672.064a8.286 8.286 0 0 1-2.448-1.504 9.374 9.374 0 0 1-1.76-2.112c-.176-.32 0-.496.128-.656.128-.128.288-.32.448-.48.16-.192.224-.32.32-.512.096-.192.032-.384-.016-.544-.064-.16-.704-1.76-.96-2.416-.256-.64-.512-.544-.704-.544H10.4c-.192 0-.512.064-.8.384-.288.32-1.056 1.04-1.056 2.528s1.08 2.944 1.232 3.136c.16.192 2.08 3.168 5.04 4.448.704.304 1.248.48 1.68.608.704.224 1.344.192 1.856.128.576-.064 1.792-.736 2.048-1.44.256-.704.256-1.312.192-1.44-.064-.128-.288-.224-.608-.384z"/>
          </svg>
        </Button>
        <Button
          variant="secondary"
          size="small"
          onClick={copyToClipboard}
          id="cta-share-clipboard"
        >
          {copySuccess ? (
            <Icon name="Check" />
          ) : (
            <Icon name="Copy" />
          )}
        </Button>  
      </div>

    </div>
  );

  const BottomSheet = () => (
    <>
      {showBottomSheet && (
        <div className="bottom-sheet-overlay" onClick={handleCloseBottomSheet}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="bottom-sheet-handle"></div>
            <div className="bottom-sheet-content">
              <div className="bottom-sheet-header">
                <h3>Unbox</h3>
                <div className='bottom-sheet-close' onClick={handleCloseBottomSheet}>
                  <Icon name='X' />
                </div>
              </div>
              <div className='bottom-sheet-content-inner'>
                <div className='bottom-sheet-title-box'>
                  <img src="/assets/images/boomtown_logo_eye.png" alt="Boomtown" className='bottom-sheet-title-box-image' />
                  <h1 className='bottom-sheet-title-box-title'>Your Boomtown story is ready to ripple across the world!</h1> 
                 </div>
                <div className='bottom-sheet-download-box'>
                  <Button variant="secondary" onClick={() => handleUnifiedShare()}>
                    Go for it!
                  </Button>
                  <div className='spacer-md'></div>
                  <p className='bottom-sheet-download-box-text'>
                  Tag <span>@boomtownfair</span> and use <span>#Boomtown2025</span> so we can find you —the most epic shares might just ripple back your way…
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  const HeroContent = () => (
    <>
      <BoomtownLogo />
      <p className="hero-day">{day}</p>
      <h1 className="hero-title">{title}</h1>
      <ShareActions />
      <div className="spacer-xxl"></div>
      <p className="hero-subtitle">{subtitle}</p>
    </>
  );

  return (
    <>
    <div className="burst-container">
      <div className="burst-svg burst-top-left"></div>
      <div className="burst-svg burst-top-right"></div>
      <div className="burst-svg burst-bottom-right"></div>
      <div className="top-zigzag"></div>  
    <div className="hero-video-container">
      <div className="share-video-container">
        <VideoPlayer />
      </div>
      <div className="hero-inner">
        <HeroContent />
      </div>
      <div className="share-actions">
        {/* <Button 
          variant="primary" 
          onClick={handleShareButtonClick} 
        >
          Share
        </Button> */}
      </div>
      <BottomSheet />
    </div>
    <div className="bottom-zigzag"></div>  
    </div>
    </>
  );
};