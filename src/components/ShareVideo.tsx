import React, { useState, useEffect, useRef } from 'react';
import './ShareVideo.css';
import '@mux/mux-player';
import { Button } from '@/design-system/Button';
import { useIsMobile } from './useIsMobile';
import { Icon } from '@/design-system/Icons';

  export const ShareVideo = ({
  playbackId = 'JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU',
  title = 'The Seeker',
  subtitle = 'One-of-a-kind recap of your Boomtown 2025',
  day = '6-10th August 2026',
  share = {
    url: "https://stream.mux.com/JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU",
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
      hashtags: ["Boomtown2025", "RipplesBecomeAWave"]
    }
  }
}) => {
  const isMobile = useIsMobile();

  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [showEndOverlay, setShowEndOverlay] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const hasStartedPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);

  const shareUrl = share.url;
  
  // Long message for native share and clipboard
  const fullMessage = `${share.default.text}\n\n${shareUrl}\n\n${share.default.hashtags.map(tag => `#${tag}`).join(' ')}`;
  



  useEffect(() => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (!playerEl) return;

    // Reset overlays on mount
    setShowStartOverlay(true);
    setShowEndOverlay(false);
    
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
        console.log('🎬 Video ended - showing end overlay');
        hasEndedRef.current = true;
        setShowEndOverlay(true);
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






  // ===== EVENT HANDLERS =====
  const handleShareGif = async () => {
    if (navigator.share && navigator.canShare) {
      try {
        // Try to share with GIF file
        const gifUrl = `https://image.mux.com/${playbackId}/animated.gif?width=320`;
        
        // Fetch the GIF and create a blob
        const response = await fetch(gifUrl);
        const blob = await response.blob();
        const file = new File([blob], 'boomtown-recap.gif', { type: 'image/gif' });
        
        const shareData = {
          title: title,
          text: fullMessage,
          files: [file]
        };
        
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return;
        }
      } catch (error) {
        console.log('Native share with file failed, falling back to text only:', error);
      }
    }
    
    // Fallback to text-only sharing
    if (navigator.share) {
      try {
        await navigator.share({ text: fullMessage });
      } catch (e) {
        console.warn('❌ Share canceled', e);
      }
    }
  };

  const handleShareVideo = async () => {
    if (navigator.share && navigator.canShare) {
      try {
        // Try to share with video file
        const videoUrl = `https://stream.mux.com/${playbackId}/high.mp4`;
        
        // Fetch the video and create a blob
        const response = await fetch(videoUrl);
        const blob = await response.blob();
        const file = new File([blob], 'boomtown-recap.mp4', { type: 'video/mp4' });
        
        const shareData = {
          title: title,
          text: fullMessage,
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
        await navigator.share({ text: fullMessage });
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
      const message = `${share.short.text}\n\n${shareUrl}\n\n${share.short.hashtags.map(tag => `#${tag}`).join(' ')}`;
      const encodedMessage = encodeURIComponent(message);
      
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
            navigator.share({ text: message });
          } else {
            copyToClipboard();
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
    const videoUrl = `https://stream.mux.com/${playbackId}/high.mp4`;
    
    // Check if it's a mobile device
    const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobileDevice) {
      // For mobile, use native share with video file
      handleShareVideo();
    } else {
      // For desktop, open in new tab
      window.open(videoUrl, '_blank');
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
    } catch (e) {
      console.warn('❌ Copy failed', e);
    }
  };

  const handleReplay = () => {
    const playerEl = playerRef.current?.querySelector('mux-player') as HTMLVideoElement;
    if (playerEl) {
      playerEl.currentTime = 0; // Reset to beginning
      setShowEndOverlay(false); // Hide end overlay
      setShowStartOverlay(true); // Show start overlay again
      
      // Reset the flags
      hasStartedPlayingRef.current = false;
      hasEndedRef.current = false;
    }
  };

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
            <Icon name="Play" />
          </div>
        </div>
      )}
      {showEndOverlay && (
        <div className="overlay end">
          <div className="overlay-buttons">
            <Button variant="secondary" onClick={handleReplay}>
              Watch again
            </Button>
            <Button variant="primary" onClick={handleShareGif}>Share this moment</Button>
          </div>
        </div>
      )}

    </div>
  );

  const ShareActions = () => (
    <div className="share-actions-container">
      <div className="share-actions-inner"> 
        <p>Other ways to share</p>
      </div>
      <div className="share-actions-inner-buttons">
        <a onClick={() => handleUnifiedShare('whatsapp')} id="cta-share-whatsapp">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 32 32">
            <path d="M16.001 3.2a12.8 12.8 0 0 0-11.04 19.2L3.2 28.8l6.48-1.76A12.8 12.8 0 1 0 16 3.2zm0 23.04a10.24 10.24 0 0 1-5.184-1.408l-.368-.208-3.84 1.056 1.056-3.712-.24-.384a10.242 10.242 0 1 1 8.576 4.656zm5.92-7.36c-.32-.16-1.888-.928-2.176-1.04-.288-.112-.496-.16-.704.16s-.8 1.04-.992 1.248c-.176.192-.352.224-.672.064a8.286 8.286 0 0 1-2.448-1.504 9.374 9.374 0 0 1-1.76-2.112c-.176-.32 0-.496.128-.656.128-.128.288-.32.448-.48.16-.192.224-.32.32-.512.096-.192.032-.384-.016-.544-.064-.16-.704-1.76-.96-2.416-.256-.64-.512-.544-.704-.544H10.4c-.192 0-.512.064-.8.384-.288.32-1.056 1.04-1.056 2.528s1.08 2.944 1.232 3.136c.16.192 2.08 3.168 5.04 4.448.704.304 1.248.48 1.68.608.704.224 1.344.192 1.856.128.576-.064 1.792-.736 2.048-1.44.256-.704.256-1.312.192-1.44-.064-.128-.288-.224-.608-.384z"/>
          </svg>
        </a>
        {/* <p className='bottom-sheet-title-box-subtitle'>Save your video to your gallery. Then post it on TikTok or Instagram to unlock the next chapter in the Boomtown saga</p> */}
        <a onClick={handleDownload} id="cta-share-download">
          <Icon name="Download" />
        </a>
        <a onClick={handleDownload} id="cta-share-instagram">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.972.24 2.428.408a4.92 4.92 0 0 1 1.778 1.154 4.922 4.922 0 0 1 1.154 1.778c.168.456.352 1.258.408 2.428.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.972-.408 2.428a4.922 4.922 0 0 1-1.154 1.778 4.92 4.92 0 0 1-1.778 1.154c-.456.168-1.258.352-2.428.408-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.972-.24-2.428-.408a4.92 4.92 0 0 1-1.778-1.154 4.922 4.922 0 0 1-1.154-1.778c-.168-.456-.352-1.258-.408-2.428C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.056-1.17.24-1.972.408-2.428a4.922 4.922 0 0 1 1.154-1.778 4.92 4.92 0 0 1 1.778-1.154c.456-.168 1.258-.352 2.428-.408C8.416 2.212 8.8 2.2 12 2.2Zm0 1.8c-3.158 0-3.527.012-4.77.068-1.013.048-1.563.215-1.928.36a3.12 3.12 0 0 0-1.148.748 3.117 3.117 0 0 0-.748 1.148c-.145.365-.312.915-.36 1.928-.056 1.243-.068 1.612-.068 4.77s.012 3.527.068 4.77c.048 1.013.215 1.563.36 1.928.166.42.41.8.748 1.148.348.338.728.582 1.148.748.365.145.915.312 1.928.36 1.243.056 1.612.068 4.77.068s3.527-.012 4.77-.068c1.013-.048 1.563-.215 1.928-.36a3.12 3.12 0 0 0 1.148-.748 3.117 3.117 0 0 0 .748-1.148c.145-.365.312-.915.36-1.928.056-1.243.068-1.612.068-4.77s-.012-3.527-.068-4.77c-.048-1.013-.215-1.563-.36-1.928a3.12 3.12 0 0 0-.748-1.148 3.117 3.117 0 0 0-1.148-.748c-.365-.145-.915-.312-1.928-.36-1.243-.056-1.612-.068-4.77-.068ZM12 7.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 1.8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.4-3.48a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>
          </svg>
        </a>
        <a onClick={() => handleUnifiedShare('x')} id="cta-share-x">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.307 3H17.2l-4.01 4.53L8.14 3H3.692l6.32 8.19L3.3 21h3.14l4.407-4.984L15.96 21h4.446l-6.776-8.84L20.307 3Zm-3.09 1.35-9.35 10.57-1.18-1.54 9.37-10.58 1.16 1.55Z"/>
          </svg>
        </a>
        <a onClick={() => handleUnifiedShare('facebook')} id="cta-share-facebook" >
          <Icon name="Facebook" />
        </a>
        <a onClick={() => handleUnifiedShare('instagram')} id="cta-share-clipboard" >
          <Icon name="Copy" />
        </a>     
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
                <h3>The Ripple</h3>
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
          <div className="share-actions">
            <Button 
              variant="primary" 
              onClick={handleShareButtonClick} 
            >
              Share
            </Button>
          </div>
           <ShareActions />
          <BottomSheet />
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