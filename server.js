require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 3000;

const API_KEY = process.env.API_KEY;
const REGION = 'asia';

app.use(cors());
app.use(express.static('public'));

// ── アカウント情報取得（PUUID）──
app.get('/api/account/:gameName/:tagLine', async (req, res) => {
  try {
    const { gameName, tagLine } = req.params;
    const url = `https://${REGION}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`;

    const data = await fetch(url, { headers: { 'X-Riot-Token': API_KEY } });

    if (!data.ok) {
      return res.status(data.status).json({ error: "Riot API error" });
    }

    res.json(await data.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── マッチIDリスト取得 ──
app.get('/api/matches/:puuid', async (req, res) => {
  try {
    const { puuid } = req.params;
    const count = req.query.count || 10;
    const url = `https://${REGION}.api.riotgames.com/tft/match/v1/matches/by-puuid/${puuid}/ids?count=${count}`;

    const data = await fetch(url, { headers: { 'X-Riot-Token': API_KEY } });

    if (!data.ok) {
      return res.status(data.status).json({ error: "Riot API error" });
    }

    res.json(await data.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── マッチ詳細取得 ──
app.get('/api/match/:matchId', async (req, res) => {
  try {
    const { matchId } = req.params;
    const url = `https://${REGION}.api.riotgames.com/tft/match/v1/matches/${matchId}`;

    const data = await fetch(url, { headers: { 'X-Riot-Token': API_KEY } });

    if (!data.ok) {
      return res.status(data.status).json({ error: "Riot API error" });
    }

    res.json(await data.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ サーバー起動中: http://localhost:${PORT}`);
});
