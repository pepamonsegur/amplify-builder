import React, { useState, useEffect, useRef } from "react";
import "./ShareVideo.css";
import "@mux/mux-player";
import { Button } from "@/design-system/Button";
import { Icon } from "@/design-system/Icons";

export const ShareVideo = ({
  playbackId,
  title,
  subtitle,
  day,
  share,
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
  const safeHashtags = (arr: string[] = []) =>
    Array.isArray(arr) ? arr.filter(Boolean) : [];
  const encodeHashtags = (arr: string[]) =>
    encodeURIComponent(
      safeHashtags(arr)
        .map((tag) => `#${tag}`)
        .join(" ")
    );

  const videoUrls = {
    highQualityVideo: `https://stream.mux.com/${playbackId}/high.mp4`,
    animatedGif: `https://image.mux.com/${playbackId}/animated.gif?width=320`,
    thumbnailImage: `https://image.mux.com/${playbackId}/thumbnail.jpg`,
    shareUrl: share.url,
    currentPageWithText: `${window.location.href}?text=${encodeURIComponent(
      share.short?.text || ""
    )}&hashtags=${encodeHashtags(share.short?.hashtags)}`,
    longFormMessage: `${share.default?.text || ""}\n\n${
      share.url
    }\n\n${safeHashtags(share.default?.hashtags)
      .map((tag) => `#${tag}`)
      .join(" ")}`,
    shortFormMessage: `${share.short?.text || ""}\n${
      window.location.href
    }\n${safeHashtags(share.short?.hashtags)
      .map((tag) => `#${tag}`)
      .join(" ")}`,
  };

  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const hasStartedPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);
  const bottomSheetRef = useRef<HTMLDivElement>(null);
  const isModalInteractionRef = useRef(false);

  // Focus management for the bottom sheet
  useEffect(() => {
    if (isBottomSheetOpen) {
      // Trap focus inside the bottom sheet
      const focusableElements = bottomSheetRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      ) as NodeListOf<HTMLElement>;

      if (focusableElements && focusableElements.length > 0) {
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === "Tab") {
            if (e.shiftKey) {
              if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
              }
            } else {
              if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
              }
            }
          } else if (e.key === "Escape") {
            closeBottomSheet();
          }
        };

        document.addEventListener("keydown", handleKeyDown);
        firstElement.focus();

        return () => {
          document.removeEventListener("keydown", handleKeyDown);
        };
      }
    }
  }, [isBottomSheetOpen]);

  const openBottomSheet = () => {
    setIsBottomSheetOpen(true);
    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Set flag to prevent video interactions during modal
    isModalInteractionRef.current = true;

    // Ensure video is paused and muted when modal opens
    const playerEl = playerRef.current?.querySelector(
      "mux-player"
    ) as HTMLVideoElement;
    if (playerEl) {
      playerEl.pause();
      playerEl.muted = true;
      playerEl.volume = 0;
      // Force the video to stop
      playerEl.currentTime = 0;
      // Disable the player temporarily
      playerEl.style.pointerEvents = "none";
      playerEl.setAttribute("disabled", "true");
    }
  };

  const closeBottomSheet = () => {
    setIsBottomSheetOpen(false);
    // Restore body scroll
    document.body.style.overflow = "";

    // Clear modal interaction flag
    isModalInteractionRef.current = false;

    // Re-enable the player
    const playerEl = playerRef.current?.querySelector(
      "mux-player"
    ) as HTMLVideoElement;
    if (playerEl) {
      playerEl.style.pointerEvents = "";
      playerEl.removeAttribute("disabled");
    }
  };

  const handlePlayClick = () => {
    const playerEl = playerRef.current?.querySelector(
      "mux-player"
    ) as HTMLVideoElement;
    if (playerEl) {
      console.log("🎬 Play button clicked");

      // Add tracking
      if (typeof gtag !== "undefined") {
        gtag("event", "video_play", {
          event_category: "Video",
          event_action: "Play",
          event_label: `Share Video: ${title}`,
        });
      }

      // Remove muted attribute to unmute
      playerEl.removeAttribute("muted");
      // Set volume to ensure audio is enabled
      playerEl.volume = 1;
      // Small delay to ensure mux-player is ready
      setTimeout(() => {
        playerEl
          .play()
          .then(() => {
            console.log("🎬 Video started playing");
            setShowStartOverlay(false);
          })
          .catch((error: unknown) => {
            console.error("❌ Failed to play video:", error);
          });
      }, 100);
    } else {
      console.error("❌ Player element not found");
    }
  };

  // ===== Event Handlers for the video player =====
  useEffect(() => {
    const playerEl = playerRef.current?.querySelector(
      "mux-player"
    ) as HTMLVideoElement;
    if (!playerEl) return;

    // Reset overlays on mount
    setShowStartOverlay(true);

    // Reset flags
    hasStartedPlayingRef.current = false;
    hasEndedRef.current = false;

    // Ensure video is paused on mount
    playerEl.pause();

    const handlePlay = () => {
      // Prevent play during modal interactions
      if (isModalInteractionRef.current) {
        console.log("🎬 Blocked video play during modal interaction");
        playerEl.pause();
        return;
      }

      hasStartedPlayingRef.current = true;
      hasEndedRef.current = false;
      setShowStartOverlay(false);
    };

    const handleEnded = () => {
      console.log("🎬 handleEnded called", {
        hasStartedPlaying: hasStartedPlayingRef.current,
        hasEnded: hasEndedRef.current,
      });
      if (hasStartedPlayingRef.current && !hasEndedRef.current) {
        console.log("🎬 Video ended");

        // Add tracking
        if (typeof gtag !== "undefined") {
          gtag("event", "video_complete", {
            event_category: "Video",
            event_action: "Complete",
            event_label: `Video Complete: ${title}`,
          });
        }

        hasEndedRef.current = true;
        setShowStartOverlay(false);
      }
    };

    // Add event listeners
    playerEl.addEventListener("play", handlePlay);
    playerEl.addEventListener("ended", handleEnded);

    // Mux-specific events
    playerEl.addEventListener("mediaended", handleEnded);
    playerEl.addEventListener("mediaend", handleEnded);
    playerEl.addEventListener("ended", handleEnded);
    playerEl.addEventListener("pause", () => {
      // Check if video ended naturally
      if (
        hasStartedPlayingRef.current &&
        !hasEndedRef.current &&
        playerEl.currentTime >= playerEl.duration - 0.1
      ) {
        handleEnded();
      }
    });

    // Additional protection against unwanted play events
    const handlePlayAttempt = (e: Event) => {
      if (isModalInteractionRef.current) {
        console.log("🎬 Blocked play attempt during modal interaction");
        e.preventDefault();
        e.stopPropagation();
        playerEl.pause();
        return false;
      }
    };

    // Listen for various play events
    playerEl.addEventListener("play", handlePlayAttempt, true);
    playerEl.addEventListener("playing", handlePlayAttempt, true);
    playerEl.addEventListener("loadstart", () => {
      if (isModalInteractionRef.current) {
        playerEl.pause();
      }
    });

    // Cleanup function
    return () => {
      playerEl.removeEventListener("play", handlePlay);
      playerEl.removeEventListener("ended", handleEnded);
      playerEl.removeEventListener("mediaended", handleEnded);
      playerEl.removeEventListener("mediaend", handleEnded);
      playerEl.removeEventListener("pause", () => {});
      playerEl.removeEventListener("play", handlePlayAttempt, true);
      playerEl.removeEventListener("playing", handlePlayAttempt, true);
    };
  }, [title]);

  // Cleanup body overflow on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // ===== Share Handlers for Sharing the video =====
  const handleShareVideo = async () => {
    if (navigator.share && navigator.canShare) {
      try {
        // Try to share with video file
        const response = await fetch(videoUrls.highQualityVideo);
        const blob = await response.blob();
        const file = new File([blob], "boomtown-recap.mp4", {
          type: "video/mp4",
        });

        const shareData = {
          title: title,
          text: videoUrls.longFormMessage,
          files: [file],
        };

        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return;
        }
      } catch (error) {
        console.log(
          "Native share with video failed, falling back to text only:",
          error
        );
      }
    }

    // Fallback to text-only sharing
    if (navigator.share) {
      try {
        await navigator.share({ text: videoUrls.longFormMessage });
      } catch (e) {
        console.warn("❌ Share canceled", e);
      }
    }
  };

  const handleUnifiedShare = (platform?: string) => {
    // Add tracking
    if (typeof gtag !== "undefined") {
      gtag("event", "share", {
        event_category: "Share",
        event_action: "Click",
        event_label: `Share Video: ${platform || "Native"} - ${title}`,
      });
    }

    const isMobileDevice =
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    if (isMobileDevice) {
      // Mobile with native share: Try video first, then GIF, then text
      handleShareVideo();
    } else {
      // Desktop or no native share: Use platform-specific URLs
      const encodedMessage = encodeURIComponent(videoUrls.shortFormMessage);

      const currentUrl = window.location.href;
      const facebookUrl = encodeURIComponent(currentUrl);
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${facebookUrl}`;

      switch (platform) {
        case "whatsapp": {
          // WhatsApp with URL included
          const whatsappText = `${videoUrls.shortFormMessage}\n\n${window.location.href}`;
          const encodedWhatsappText = encodeURIComponent(whatsappText);
          window.open(`https://wa.me/?text=${encodedWhatsappText}`, "_blank");
          break;
        }
        case "twitter":
        case "x":
          window.open(
            `https://twitter.com/intent/tweet?text=${encodedMessage}`,
            "_blank"
          );
          break;
        case "facebook":
          // Facebook share - only URL parameter works reliably
          window.open(facebookShareUrl, "_blank", "width=600,height=400");
          break;
        case "instagram":
          // Instagram doesn't support direct sharing via URL, so we'll copy to clipboard
          copyToClipboard();
          break;
        default:
          // Generic share - try native first, then copy to clipboard
          if (navigator.share) {
            navigator.share({ text: videoUrls.shortFormMessage });
          } else {
            copyToClipboard();
          }
      }
    }
  };

  const handleDownload = () => {
    // Add tracking
    if (typeof gtag !== "undefined") {
      gtag("event", "download", {
        event_category: "Video",
        event_action: "Download",
        event_label: `Download Video: ${title}`,
      });
    }

    const filename = "boomtown-2025.mp4";

    // Always force download regardless of device
    fetch(videoUrls.highQualityVideo)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.blob();
      })
      .then((blob) => {
        // Crear URL del blob
        const blobUrl = URL.createObjectURL(blob);

        // Crear link de descarga
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = filename;
        link.style.display = "none";
        link.rel = "noopener noreferrer";

        // Agregar al DOM, hacer click y limpiar
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Limpiar el blob URL después de un delay
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
        }, 100);
      })
      .catch((error) => {
        console.error("❌ Download failed:", error);
        // Fallback: abrir en nueva pestaña
        window.open(videoUrls.highQualityVideo, "_blank");
      });
  };

  const copyToClipboard = async () => {
    // Add tracking
    if (typeof gtag !== "undefined") {
      gtag("event", "copy", {
        event_category: "Share",
        event_action: "Copy",
        event_label: `Copy Video Link: ${title}`,
      });
    }

    try {
      await navigator.clipboard.writeText(videoUrls.shortFormMessage);
      setCopySuccess(true);
      // Revert back to copy icon after 2 seconds
      setTimeout(() => {
        setCopySuccess(false);
      }, 2000);
    } catch (e) {
      console.warn("❌ Copy failed", e);
    }
  };

  // ===== Reusable components =====
  const BoomtownLogo = () => (
    <div className="boomtown-logo">
      <img
        src="https://cdn.prod.website-files.com/66fbea41b5ef08dc592dbf06/6717a40580fdca6799380fed_6717896f0c8ec95d58462c85_Chapter%20Logo%20%2B%20Lightning%20Symbol%20Square%404x%201.avif"
        alt="Boomtown"
      />
    </div>
  );

  const VideoPlayer = () => (
    <div
      className="share-box"
      ref={playerRef}
      onClick={(e) => {
        if (isModalInteractionRef.current) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }}
    >
      {React.createElement("mux-player", {
        "stream-type": "on-demand",
        "metadata-video-title": title,
        "metadata-viewer-user-id": "guest",
        "playback-id": playbackId,
        poster: videoUrls.thumbnailImage,
        autoplay: false,
        playsinline: true,
        preload: "none",
        download: true,
        muted: true,
        style: { aspectRatio: "9 / 16", width: "100%", borderRadius: "16px" },
      })}
      {showStartOverlay && (
        <div className="overlay start" onClick={handlePlayClick}>
          <img
            src="./boomtown/images/boomtown_video_bg.png"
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
        <div className="share-dropdown-container">
          <Button
            variant="primary"
            size="small"
            tabIndex={0}
            data-event-category="Share"
            data-event-action="Click"
            data-event-label="Share Video Dropdown"
            onClick={openBottomSheet}
          >
            <Icon name="Share" />
          </Button>
          {/* Hidden element to prevent :only-child rule */}
          <div style={{ display: "none" }}></div>
          <div className="share-dropdown">
            <div
              className="share-dropdown-item"
              onClick={() => {
                handleUnifiedShare("facebook");
                closeBottomSheet();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </div>
            <div
              className="share-dropdown-item"
              onClick={() => {
                handleUnifiedShare("x");
                closeBottomSheet();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7a1 1 0 1 0-1.41 1.42L10.59 12l-4.89 4.88a1 1 0 0 0 1.41 1.42L12 13.41l4.88 4.89a1 1 0 0 0 1.42-1.41L13.41 12l4.89-4.88a1 1 0 0 0 0-1.41z" />
              </svg>
            </div>
            <div
              className="share-dropdown-item"
              onClick={() => {
                handleUnifiedShare("whatsapp");
                closeBottomSheet();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M21 11.5a9.5 9.5 0 1 0-17.6 5.7L3 21l3.9-1a9.5 9.5 0 0 0 14.1-8.5z" />
                <path d="M16.5 15.5c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a7.5 7.5 0 0 1-2.2-2 8.7 8.7 0 0 1-1.2-2c-.1-.3 0-.4.1-.6.1-.1.2-.3.4-.5s.2-.4.3-.6c.1-.2 0-.4-.1-.6l-1-2.4c-.1-.3-.3-.3-.6-.3h-.8c-.3 0-.7.1-1 .4s-.8.9-.8 2.1.9 2.5 1.1 2.7c.1.2 1.9 3 4.5 4.1.6.2 1 .4 1.4.5.6.2 1.1.1 1.5.1.5 0 1.5-.6 1.7-1.1s.2-1 0-1.1z" />
              </svg>
            </div>
          </div>
          <BottomSheet />
        </div>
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
        <Button
          variant="secondary"
          size="small"
          onClick={copyToClipboard}
          id="cta-share-clipboard"
          data-event-category="Share"
          data-event-action="Click"
          data-event-label="Copy Video Link Button"
        >
          {copySuccess ? <Icon name="Check" /> : <Icon name="Copy" />}
        </Button>
      </div>
    </div>
  );

  const BottomSheet = () => (
    <div
      className={`bottom-sheet-overlay ${isBottomSheetOpen ? "active" : ""}`}
      onClick={closeBottomSheet}
    >
      <div
        className="bottom-sheet"
        ref={bottomSheetRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bottom-sheet-handle"></div>
        <div className="bottom-sheet-content">
          <div className="bottom-sheet-header">
            <h3>Unbox</h3>
            <div className="bottom-sheet-close" onClick={closeBottomSheet}>
              <Icon name="X" />
            </div>
          </div>
          <div className="bottom-sheet-content-inner">
            <div className="bottom-sheet-title-box">
              <img
                src="./boomtown/images/boomtown_logo_eye.png"
                alt="Boomtown"
                className="bottom-sheet-title-box-image"
              />
              <h1 className="bottom-sheet-title-box-title">
                Your Boomtown story is ready to ripple across the world!
              </h1>
            </div>
            <p className="bottom-sheet-download-box-text">
              Tag <span>@boomtownfair</span> and use{" "}
              <span>#Boomtown2025 #Unbox</span> so we can find you —the most
              epic shares might just ripple back your way…
            </p>
            <div className="bottom-sheet-download-box">
              <Button
                variant="secondary"
                onClick={() => {
                  handleUnifiedShare();
                  closeBottomSheet();
                }}
                data-event-category="Share"
                data-event-action="Click"
                data-event-label="Share Video Bottom Sheet CTA"
              >
                Go for it!
              </Button>
              <div className="spacer-md"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
      <div
        className="hero-video-container"
        data-event-category="Video"
        data-event-action="View"
        data-event-label={`Share Video: ${title}`}
      >
        <div className="share-video-container">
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
