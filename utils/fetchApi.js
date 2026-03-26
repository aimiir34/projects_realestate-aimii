import axios from "axios";

export const baseUrl = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url) => {
  const rapidApiKey = process.env.NEXT_PUBLIC_RAPID_API_KEY;

  // #region agent log (temporary debugging)
  try {
    if (typeof window === 'undefined') {
      const fs = require('fs');
      const path = require('path');
      const logPath =
        'C:\\Users\\M.Ammar\\OneDrive\\Desktop\\RealEstate App\\projects_realestate-aimii\\.cursor\\debug.log';
      if (rapidApiKey === undefined || rapidApiKey === '') {
        fs.mkdirSync(path.dirname(logPath), { recursive: true });
        fs.appendFileSync(
          logPath,
          JSON.stringify({
            id: 'rapidapi-env-check',
            timestamp: Date.now(),
            location: 'utils/fetchApi.js:pre_axios_header',
            message:
              'RapidAPI key was undefined/empty when setting x-rapidapi-key',
            data: {
              NEXT_PUBLIC_RAPID_API_KEY_defined:
                rapidApiKey !== undefined,
              NEXT_PUBLIC_RAPID_API_KEY_empty: rapidApiKey === '',
              requested_url: url,
            },
            hypothesisId: 'H2',
          }) + '\n'
        );
      }
    }
  } catch (_) {}
  // #endregion

  const { data } = await axios.get((url), {
    headers: {
      'x-rapidapi-host': 'bayut.p.rapidapi.com',
      'x-rapidapi-key': rapidApiKey,
    },
  });
    
  return data;
}