import { useEffect, useState } from 'react';

// We'll fill these in after you create your YouTube channel.
const CHANNEL_ID = 'UCB9ZgMsbekyxJ7iJVxjuQSA';
const CHANNEL_URL = 'https://youtube.com/@mcyrexdigtalacademy?si=5ylBY2mYV_2BSOQ5';

export default function PersonalTutorials() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadTutorials() {
    if (!CHANNEL_ID) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `/api/media/channel?channelId=${encodeURIComponent(CHANNEL_ID)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to load your tutorials right now.'
        );
      }

      const results = Array.isArray(data)
        ? data
        : data.videos || data.results || [];

      setVideos(results);
    } catch (err) {
      setError(err.message || 'Unable to load your tutorials.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTutorials();
  }, []);

  return (
    <section id="personal-tutorials" className="tutorial-section">
      <div className="tutorial-container">

        <div className="tutorial-heading">
          <span className="tutorial-eyebrow">
            LEARN • EXPLORE • GROW
          </span>

          <h2>My Personal Tutorials</h2>

          <p>
            Welcome to my personal tutorial library. Explore practical
            lessons, educational videos and knowledge-sharing content
            designed to help you learn and grow at your own pace.
          </p>
        </div>

        <div className="tutorial-channel-banner">
          <div className="tutorial-channel-icon">
            ▶
          </div>

          <div className="tutorial-channel-text">
            <h3>Learn With Me on YouTube</h3>
            <p>
              Watch my tutorials here on my portfolio or visit my
              YouTube channel for more learning resources.
            </p>
          </div>

          {CHANNEL_URL ? (
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tutorial-channel-button"
            >
              Visit My Channel ↗
            </a>
          ) : (
            <span className="tutorial-coming-soon">
              Channel link coming soon
            </span>
          )}
        </div>

        <div className="tutorial-library-heading">
          <div>
            <h3>Latest Tutorials</h3>
            <p>My latest public video uploads.</p>
          </div>

          {CHANNEL_ID && (
            <button
              type="button"
              onClick={loadTutorials}
              disabled={loading}
              className="tutorial-refresh"
            >
              {loading ? 'Loading...' : '↻ Refresh'}
            </button>
          )}
        </div>

        {!CHANNEL_ID && (
          <div className="tutorial-empty">
            <div className="tutorial-empty-icon">▶</div>
            <h3>Your Tutorial Library Is Getting Ready</h3>
            <p>
              My YouTube channel will be connected here soon.
              Once connected, my latest public tutorials will
              automatically appear in this section.
            </p>
          </div>
        )}

        {loading && (
          <p className="tutorial-status">
            Loading your latest tutorials...
          </p>
        )}

        {error && (
          <p className="tutorial-error">{error}</p>
        )}

        {videos.length > 0 && (
          <div className="tutorial-grid">
            {videos.map((video) => (
              <button
                type="button"
                key={video.videoId}
                className="tutorial-card"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="tutorial-thumbnail">
                  <img
                    src={
                      video.thumbnail ||
                      `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`
                    }
                    alt={video.title}
                    loading="lazy"
                  />

                  <span className="tutorial-play-button">▶</span>
                </div>

                <div className="tutorial-card-content">
                  <h4>{video.title}</h4>

                  <p>
                    {video.description
                      ? video.description.slice(0, 110) +
                        (video.description.length > 110 ? '...' : '')
                      : 'Watch this tutorial and learn something new.'}
                  </p>

                  <span className="tutorial-watch-label">
                    Watch Tutorial →
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {videos.length === 0 && CHANNEL_ID && !loading && !error && (
          <div className="tutorial-empty">
            <h3>No public tutorials found yet</h3>
            <p>
              Your public YouTube uploads will appear here
              when they are available.
            </p>
          </div>
        )}

        {selectedVideo && (
          <div
            className="tutorial-player-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedVideo(null);
              }
            }}
          >
            <div className="tutorial-player-box">
              <div className="tutorial-player-header">
                <h3>{selectedVideo.title}</h3>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video"
                >
                  ✕
                </button>
              </div>

              <div className="tutorial-player-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    selectedVideo.videoId
                  )}?rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="tutorial-player-footer">
                <p>Enjoyed this tutorial?</p>

                <a
                  href={`https://www.youtube.com/watch?v=${encodeURIComponent(
                    selectedVideo.videoId
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch or engage on YouTube ↗
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="tutorial-bottom-note">
          <p>
            New tutorials will be added to this library as they
            become publicly available on my YouTube channel.
          </p>
        </div>

      </div>

      <style>{`
        .tutorial-section {
          padding: 95px 0;
          background: transparent;
          color: #fff;
        }

        .tutorial-container {
          width: min(1200px, 92%);
          margin: 0 auto;
        }

        .tutorial-heading {
          max-width: 750px;
          text-align: center;
          margin: 0 auto 40px;
        }

        .tutorial-eyebrow {
          color: #38bdf8;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .tutorial-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 750;
          margin: 14px 0;
        }

        .tutorial-heading p {
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.9;
        }

        .tutorial-channel-banner {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 24px;
          margin-bottom: 45px;
          border: 1px solid rgba(56,189,248,.2);
          border-radius: 17px;
          background: rgba(15,23,42,.7);
        }

        .tutorial-channel-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(239,68,68,.13);
          color: #f87171;
          font-size: 23px;
        }

        .tutorial-channel-text {
          flex: 1;
        }

        .tutorial-channel-text h3 {
          font-size: 17px;
          margin-bottom: 7px;
        }

        .tutorial-channel-text p {
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.7;
        }

        .tutorial-channel-button {
          padding: 12px 17px;
          border-radius: 9px;
          background: #0284c7;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
        }

        .tutorial-coming-soon {
          color: #38bdf8;
          font-size: 12px;
          white-space: nowrap;
        }

        .tutorial-library-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 23px;
        }

        .tutorial-library-heading h3 {
          font-size: 21px;
          margin-bottom: 6px;
        }

        .tutorial-library-heading p {
          color: #94a3b8;
          font-size: 13px;
        }

        .tutorial-refresh {
          padding: 9px 14px;
          border: 1px solid rgba(56,189,248,.3);
          border-radius: 8px;
          background: transparent;
          color: #38bdf8;
          cursor: pointer;
        }

        .tutorial-refresh:disabled {
          opacity: .5;
          cursor: wait;
        }

        .tutorial-empty {
          padding: 55px 25px;
          text-align: center;
          border: 1px dashed rgba(56,189,248,.3);
          border-radius: 17px;
          background: rgba(15,23,42,.45);
        }

        .tutorial-empty-icon {
          display: grid;
          place-items: center;
          width: 55px;
          height: 55px;
          margin: 0 auto 18px;
          border-radius: 50%;
          background: rgba(56,189,248,.12);
          color: #38bdf8;
          font-size: 23px;
        }

        .tutorial-empty h3 {
          font-size: 19px;
          margin-bottom: 10px;
        }

        .tutorial-empty p {
          max-width: 530px;
          margin: 0 auto;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.8;
        }

        .tutorial-status,
        .tutorial-error {
          margin: 20px 0;
          color: #94a3b8;
          font-size: 14px;
        }

        .tutorial-error {
          color: #fca5a5;
        }

        .tutorial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .tutorial-card {
          overflow: hidden;
          padding: 0;
          text-align: left;
          border: 1px solid rgba(148,163,184,.15);
          border-radius: 15px;
          background: rgba(15,23,42,.72);
          color: #fff;
          cursor: pointer;
          transition: transform .25s, border-color .25s;
        }

        .tutorial-card:hover {
          transform: translateY(-4px);
          border-color: rgba(56,189,248,.6);
        }

        .tutorial-thumbnail {
          position: relative;
          aspect-ratio: 16 / 9;
          background: #071629;
        }

        .tutorial-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .tutorial-play-button {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: #fff;
          font-size: 29px;
          background: rgba(0,0,0,.12);
          text-shadow: 0 2px 12px #000;
        }

        .tutorial-card-content {
          padding: 18px;
        }

        .tutorial-card-content h4 {
          margin-bottom: 10px;
          font-size: 15px;
          line-height: 1.5;
        }

        .tutorial-card-content p {
          min-height: 55px;
          margin-bottom: 15px;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.7;
        }

        .tutorial-watch-label {
          color: #38bdf8;
          font-size: 12px;
          font-weight: 700;
        }

        .tutorial-player-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 20px;
          overflow-y: auto;
          background: rgba(2,6,23,.92);
        }

        .tutorial-player-box {
          width: min(850px, 100%);
          padding: 20px;
          border: 1px solid rgba(56,189,248,.25);
          border-radius: 17px;
          background: #0f172a;
        }

        .tutorial-player-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 15px;
        }

        .tutorial-player-header h3 {
          font-size: 16px;
          line-height: 1.5;
        }

        .tutorial-player-header button {
          border: 0;
          background: transparent;
          color: #fff;
          font-size: 22px;
          cursor: pointer;
        }

        .tutorial-player-frame {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 12px;
          background: #000;
        }

        .tutorial-player-frame iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .tutorial-player-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          padding-top: 18px;
        }

        .tutorial-player-footer p {
          color: #94a3b8;
          font-size: 13px;
        }

        .tutorial-player-footer a {
          color: #38bdf8;
          font-size: 13px;
          text-decoration: none;
        }

        .tutorial-bottom-note {
          margin-top: 35px;
          text-align: center;
        }

        .tutorial-bottom-note p {
          color: #64748b;
          font-size: 12px;
          line-height: 1.8;
        }

        @media (max-width: 800px) {
          .tutorial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .tutorial-channel-banner {
            flex-wrap: wrap;
          }

          .tutorial-channel-button {
            margin-left: 70px;
          }
        }

        @media (max-width: 540px) {
          .tutorial-section {
            padding: 65px 0;
          }

          .tutorial-grid {
            grid-template-columns: 1fr;
          }

          .tutorial-channel-banner {
            align-items: flex-start;
          }

          .tutorial-channel-button {
            margin-left: 0;
          }

          .tutorial-player-box {
            padding: 12px;
          }
        }
      `}</style>
    </section>
  );
}