import { useState } from 'react';

export default function MediaDiscovery() {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(e) {
    e.preventDefault();

    const searchTerm = query.trim();

    if (!searchTerm) return;

    setLoading(true);
    setError('');
    setVideos([]);
    setSelectedVideo(null);

    try {
      const response = await fetch(
        `/api/media/search?q=${encodeURIComponent(searchTerm)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to search YouTube right now.');
      }

      const results = Array.isArray(data)
        ? data
        : data.videos || data.results || [];

      setVideos(results);

      if (results.length === 0) {
        setError('No videos found. Try another search.');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="media-discovery" className="media-section">
      <div className="media-container">

        <div className="media-heading">
          <span className="media-eyebrow">
            MEDIA DISCOVERY & RESEARCH
          </span>

          <h2>YouTube Media Discovery</h2>

          <p>
            Discover useful videos, educational resources and creative
            inspiration from across YouTube. This media discovery tool
            demonstrates how businesses, schools, content creators and
            organizations can find relevant video content more easily.
          </p>
        </div>

     <div className="media-benefits">
  <div className="media-benefit">
    <img
      src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
      alt="Modern professional business office"
      loading="lazy"
    />
    <div className="media-benefit-content">
      <span>01</span>
      <h3>Businesses</h3>
      <p>Research industry content, trends and video inspiration.</p>
    </div>
  </div>

  <div className="media-benefit">
    <img
      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"
      alt="Teacher and students in a classroom"
      loading="lazy"
    />
    <div className="media-benefit-content">
      <span>02</span>
      <h3>Education</h3>
      <p>Discover tutorials, lessons and learning resources.</p>
    </div>
  </div>

  <div className="media-benefit">
    <img
      src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800"
      alt="Creative professional working on content"
      loading="lazy"
    />
    <div className="media-benefit-content">
      <span>03</span>
      <h3>Creators</h3>
      <p>Explore content ideas and relevant videos in your field.</p>
    </div>
  </div>

  <div className="media-benefit">
    <img
      src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800"
      alt="Professional organization team collaborating"
      loading="lazy"
    />
    <div className="media-benefit-content">
      <span>04</span>
      <h3>Organizations</h3>
      <p>Find media resources for research and communication.</p>
    </div>
  </div>
</div>

        <div className="media-search-panel">
          <div className="media-search-title">
            <span className="media-search-icon">▶</span>
            <div>
              <h3>Explore YouTube</h3>
              <p>Search public YouTube videos by topic or keyword.</p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="media-search-form">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tutorials, technology, business..."
              maxLength={150}
              aria-label="Search YouTube videos"
            />

            <button type="submit" disabled={loading || !query.trim()}>
              {loading ? 'Searching...' : 'Search Videos'}
            </button>
          </form>

          {loading && (
            <p className="media-status">Finding relevant videos...</p>
          )}

          {error && !loading && (
            <p className="media-error">{error}</p>
          )}

          {videos.length > 0 && (
            <div className="media-results">
              <h3>Search Results</h3>

              <div className="media-video-grid">
                {videos.map((video) => (
                  <button
                    type="button"
                    className={`media-video-card ${
                      selectedVideo?.videoId === video.videoId
                        ? 'media-video-active'
                        : ''
                    }`}
                    key={video.videoId}
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="media-thumbnail">
                      <img
                        src={
                          video.thumbnail ||
                          `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`
                        }
                        alt={video.title}
                        loading="lazy"
                      />
                      <span className="media-play">▶</span>
                    </div>

                    <div className="media-video-info">
                      <h4>{video.title}</h4>
                      <p>{video.channelTitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedVideo && (
            <div className="media-player">
              <div className="media-player-heading">
                <h3>{selectedVideo.title}</h3>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close video player"
                >
                  ✕
                </button>
              </div>

              <div className="media-player-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    selectedVideo.videoId
                  )}`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${encodeURIComponent(
                  selectedVideo.videoId
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="media-youtube-link"
              >
                Watch on YouTube ↗
              </a>
            </div>
          )}
        </div>

        <div className="media-cta">
          <h3>Need a Media Discovery Solution for Your Organization?</h3>
          <p>
            I build digital solutions that help businesses and
            organizations discover, organize and work with useful media
            resources.
          </p>
          <a href="#contact">Let's Discuss Your Project ↗</a>
        </div>
      </div>

      <style>{`
        .media-section {
          padding: 95px 0;
          background: transparent;
          color: #fff;
        }

        .media-container {
          width: min(1200px, 92%);
          margin: 0 auto;
        }

        .media-heading {
          max-width: 760px;
          text-align: center;
          margin: 0 auto 45px;
        }

        .media-eyebrow {
          color: #38bdf8;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .media-heading h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 750;
          margin: 14px 0;
        }

        .media-heading p {
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.9;
        }

        .media-benefits {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 35px;
        }

     .media-benefit {
  overflow: hidden;
  padding: 0;
  border: 1px solid rgba(148,163,184,.13);
  border-radius: 15px;
  background: rgba(15,23,42,.65);
  transition: transform .3s ease, border-color .3s ease;
}

.media-benefit:hover {
  transform: translateY(-5px);
  border-color: rgba(56,189,248,.6);
}
  .media-benefit > img {
  display: block;
  width: 100%;
  height: 155px;
  object-fit: cover;
}

.media-benefit-content {
  padding: 20px;
}
  .media-benefit span {
  color: #38bdf8;
  font-size: 12px;
  font-weight: 700;
}

.media-benefit h3 {
  font-size: 16px;
  margin: 12px 0 8px;
}

.media-benefit p {
  color: #94a3b8;
  font-size: 13px;
  line-height: 1.7;
}

        .media-benefit span {
          color: #38bdf8;
          font-size: 12px;
          font-weight: 700;
        }

        .media-benefit h3 {
          font-size: 16px;
          margin: 12px 0 8px;
        }

        .media-benefit p {
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.7;
        }

        .media-search-panel {
          padding: clamp(20px, 4vw, 38px);
          border: 1px solid rgba(56,189,248,.2);
          border-radius: 20px;
          background: rgba(15,23,42,.75);
        }

        .media-search-title {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 25px;
        }

        .media-search-icon {
          display: grid;
          place-items: center;
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          border-radius: 12px;
          background: rgba(56,189,248,.12);
          color: #38bdf8;
        }

        .media-search-title h3 {
          font-size: 20px;
          margin-bottom: 5px;
        }

        .media-search-title p {
          color: #94a3b8;
          font-size: 13px;
        }

        .media-search-form {
          display: flex;
          gap: 12px;
        }

        .media-search-form input {
          flex: 1;
          min-width: 0;
          padding: 15px 17px;
          border: 1px solid rgba(148,163,184,.2);
          border-radius: 10px;
          outline: none;
          background: #071629;
          color: #fff;
          font-size: 14px;
        }

        .media-search-form input:focus {
          border-color: #38bdf8;
        }

        .media-search-form button {
          padding: 14px 22px;
          border: 0;
          border-radius: 10px;
          background: #0284c7;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        .media-search-form button:disabled {
          opacity: .55;
          cursor: not-allowed;
        }

        .media-status,
        .media-error {
          margin-top: 20px;
          font-size: 14px;
          color: #94a3b8;
        }

        .media-error {
          color: #fca5a5;
        }

        .media-results {
          margin-top: 35px;
        }

        .media-results > h3 {
          margin-bottom: 20px;
          font-size: 19px;
        }

        .media-video-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .media-video-card {
          padding: 0;
          overflow: hidden;
          text-align: left;
          border: 1px solid rgba(148,163,184,.15);
          border-radius: 14px;
          background: rgba(7,22,41,.9);
          color: #fff;
          cursor: pointer;
          transition: border-color .25s, transform .25s;
        }

        .media-video-card:hover,
        .media-video-active {
          border-color: #38bdf8;
          transform: translateY(-3px);
        }

        .media-thumbnail {
          position: relative;
          aspect-ratio: 16 / 9;
          background: #071629;
        }

        .media-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .media-play {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: white;
          font-size: 28px;
          text-shadow: 0 2px 10px #000;
          background: rgba(0,0,0,.12);
        }

        .media-video-info {
          padding: 15px;
        }

        .media-video-info h4 {
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 8px;
        }

        .media-video-info p {
          color: #94a3b8;
          font-size: 12px;
        }

        .media-player {
          margin-top: 35px;
        }

        .media-player-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 15px;
        }

        .media-player-heading h3 {
          font-size: 17px;
        }

        .media-player-heading button {
          color: #fff;
          background: transparent;
          border: 0;
          cursor: pointer;
          font-size: 20px;
        }

        .media-player-frame {
          position: relative;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 14px;
          background: #000;
        }

        .media-player-frame iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .media-youtube-link {
          display: inline-block;
          margin-top: 15px;
          color: #38bdf8;
          font-size: 13px;
          text-decoration: none;
        }

        .media-cta {
          margin-top: 35px;
          padding: 30px;
          text-align: center;
          border: 1px solid rgba(56,189,248,.17);
          border-radius: 17px;
          background: rgba(15,23,42,.5);
        }

        .media-cta h3 {
          font-size: 20px;
          margin-bottom: 12px;
        }

        .media-cta p {
          max-width: 650px;
          margin: 0 auto 20px;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.8;
        }

        .media-cta a {
          display: inline-block;
          padding: 12px 20px;
          border-radius: 9px;
          background: #0284c7;
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
        }

        @media (max-width: 800px) {
          .media-benefits {
            grid-template-columns: repeat(2, 1fr);
          }

          .media-video-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 540px) {
          .media-section {
            padding: 65px 0;
          }

          .media-benefits,
          .media-video-grid {
            grid-template-columns: 1fr;
          }

          .media-search-form {
            flex-direction: column;
          }

          .media-search-form button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}