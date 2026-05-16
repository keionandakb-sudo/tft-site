const API_KEY = 'RGAPI-f1bbfb79-59b8-480e-9dc2-cf3277067c54';
const GAME_NAME = 'rein222';
const TAG_LINE = '222';

async function getMatches() {
  const accountRes = await fetch(
    `https://asia.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${GAME_NAME}/${TAG_LINE}`,
    { headers: { 'X-Riot-Token': API_KEY } }
  );
  const account = await accountRes.json();
  const puuid = account.puuid;
  console.log('PUUID:', puuid);

  const matchListRes = await fetch(
    `https://asia.api.riotgames.com/tft/match/v1/matches/by-puuid/${puuid}/ids?count=5`,
    { headers: { 'X-Riot-Token': API_KEY } }
  );
  const matchList = await matchListRes.json();
  console.log('マッチIDリスト:', matchList);

  const matchRes = await fetch(
    `https://asia.api.riotgames.com/tft/match/v1/matches/${matchList[0]}`,
    { headers: { 'X-Riot-Token': API_KEY } }
  );
  const match = await matchRes.json();
  console.log('マッチ詳細:', JSON.stringify(match, null, 2));
}

getMatches();