import express from 'express';
import dotenv from 'dotenv';
import { Resend } from 'resend';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 5000;

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(express.json({ limit: '10kb' }));

// CONTACT FORM ENDPOINT
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid contact details.',
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.',
      });
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: 'One or more fields are too long.',
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    if (
      !process.env.RESEND_API_KEY ||
      !process.env.CONTACT_EMAIL ||
      !process.env.RESEND_FROM_EMAIL
    ) {
      console.error('Email environment variables are missing.');

      return res.status(500).json({
        success: false,
        message: 'Email service is not configured.',
      });
    }

    const escapeHtml = (value) =>
      value.replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char]);

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [process.env.CONTACT_EMAIL],
      replyTo: cleanEmail,
      subject: `Portfolio Contact: ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
      html: `
        <h2>New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <h3>Message:</h3>
        <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);

      return res.status(502).json({
        success: false,
        message: 'Unable to send your message. Please try again.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully.',
      id: data?.id,
    });
  } catch (error) {
    console.error('Contact error:', error);

    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.',
    });
  }
});

// YOUTUBE MEDIA SEARCH ENDPOINT
app.get('/api/media/search', async (req, res) => {
  try {
    const query =
      typeof req.query.q === 'string' ? req.query.q.trim() : '';

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Please enter something to search for.',
      });
    }

    if (query.length > 150) {
      return res.status(400).json({
        success: false,
        message: 'Your search query is too long.',
      });
    }

    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      console.error('YouTube API key is missing.');

      return res.status(503).json({
        success: false,
        message: 'Media search is not configured yet.',
      });
    }

    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const maxResults = Number.isFinite(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 12)
      : 8;

    const youtubeUrl = new URL(
      'https://www.googleapis.com/youtube/v3/search'
    );

    youtubeUrl.search = new URLSearchParams({
      part: 'snippet',
      type: 'video',
      q: query,
      maxResults: String(maxResults),
      safeSearch: 'moderate',
      key: apiKey,
    }).toString();

    const response = await fetch(youtubeUrl);

    const result = await response.json();

    if (!response.ok) {
      console.error(
        'YouTube API error:',
        result.error?.message || response.status
      );

      return res.status(502).json({
        success: false,
        message:
          'Unable to retrieve search results right now. Please try again later.',
      });
    }

    const videos = (result.items || []).map((item) => ({
      videoId: item.id?.videoId,
      title: item.snippet?.title || '',
      description: item.snippet?.description || '',
      thumbnail:
        item.snippet?.thumbnails?.high?.url ||
        item.snippet?.thumbnails?.medium?.url ||
        item.snippet?.thumbnails?.default?.url ||
        '',
      channelTitle: item.snippet?.channelTitle || '',
      publishedAt: item.snippet?.publishedAt || '',
    }));

    return res.status(200).json({
      success: true,
      query,
      totalResults: result.pageInfo?.totalResults || 0,
      videos,
    });
  } catch (error) {
    console.error('Media search error:', error);

    return res.status(500).json({
      success: false,
      message: 'Something went wrong with media search.',
    });
  }
});

// HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio backend is running.',
  });
});

// PERSONAL YOUTUBE CHANNEL VIDEOS ENDPOINT
app.get('/api/media/channel', async (req, res) => {
  try {
    const channelId =
      typeof req.query.channelId === 'string'
        ? req.query.channelId.trim()
        : '';

    if (!channelId || channelId.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid YouTube channel ID.',
      });
    }

    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      console.error('YouTube API key is missing.');

      return res.status(503).json({
        success: false,
        message: 'YouTube service is not configured yet.',
      });
    }

    // First, find the channel's uploads playlist.
    const channelUrl = new URL(
      'https://www.googleapis.com/youtube/v3/channels'
    );

    channelUrl.search = new URLSearchParams({
      part: 'snippet,contentDetails',
      id: channelId,
      key: apiKey,
    }).toString();

    const channelResponse = await fetch(channelUrl);
    const channelResult = await channelResponse.json();

    if (!channelResponse.ok) {
      console.error(
        'YouTube channel error:',
        channelResult.error?.message || channelResponse.status
      );

      return res.status(502).json({
        success: false,
        message: 'Unable to retrieve your YouTube channel.',
      });
    }

    const channel = channelResult.items?.[0];

    if (!channel) {
      return res.status(404).json({
        success: false,
        message: 'YouTube channel not found. Please check the channel ID.',
      });
    }

    const uploadsPlaylistId =
      channel.contentDetails?.relatedPlaylists?.uploads;
console.log('YouTube channel:', channel.snippet?.title);
console.log('YouTube uploads playlist ID:', uploadsPlaylistId);
    if (!uploadsPlaylistId) {
      return res.status(404).json({
        success: false,
        message: 'Could not find the channel uploads playlist.',
      });
    }

    // Next, retrieve the latest public uploads.
    const playlistUrl = new URL(
      'https://www.googleapis.com/youtube/v3/playlistItems'
    );

    playlistUrl.search = new URLSearchParams({
      part: 'snippet,contentDetails',
      playlistId: uploadsPlaylistId,
      maxResults: '12',
      key: apiKey,
    }).toString();

    const playlistResponse = await fetch(playlistUrl);
    const playlistResult = await playlistResponse.json();

    if (!playlistResponse.ok) {
      console.error(
        'YouTube playlist error:',
        playlistResult.error?.message || playlistResponse.status
      );

      return res.status(502).json({
        success: false,
        message: 'Unable to retrieve your channel videos.',
      });
    }

    const videos = (playlistResult.items || [])
      .map((item) => ({
        videoId: item.contentDetails?.videoId,
        title: item.snippet?.title || '',
        description: item.snippet?.description || '',
        thumbnail:
          item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url ||
          '',
        channelTitle: item.snippet?.channelTitle || channel.snippet?.title || '',
        publishedAt:
          item.contentDetails?.videoPublishedAt ||
          item.snippet?.publishedAt ||
          '',
      }))
      .filter((video) => video.videoId);

    return res.status(200).json({
      success: true,
      channelTitle: channel.snippet?.title || '',
      videos,
    });
  } catch (error) {
    console.error('Channel videos error:', error);

    return res.status(500).json({
      success: false,
      message: 'Something went wrong retrieving channel videos.',
    });
  }
});

// SERVE THE PRODUCTION REACT WEBSITE
app.use(express.static(path.join(__dirname, '../dist')));

// HANDLE REACT ROUTES
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// START SERVER
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio backend running on port ${PORT}`);
});