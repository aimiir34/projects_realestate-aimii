import axios from "axios";

export const baseUrl = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url) => {
  // #region agent log
  const rapidApiKey =
    process.env.NEXT_PUBLIC_RAPID_API_KEY ?? process.env['NEXT_PUBLIC-RAPID-API-KEY'];

  // #region agent log to file
  try {
    // Server-side only: avoids bundling `fs` into the browser.
    if (typeof window === 'undefined') {
      const fs = require('fs');
      const logPath =
        'C:\\Users\\M.Ammar\\OneDrive\\Desktop\\RealEstate App\\projects_realestate-aimii\\.cursor\\debug.log';
      fs.appendFileSync(
        logPath,
        JSON.stringify({
          runId: 'debug1',
          hypothesisId: 'H1',
          location: 'utils/fetchApi.js:fetchApi_pre_axios',
          message: 'RapidAPI env presence before request',
          data: {
            NEXT_PUBLIC_RAPID_API_KEY_defined:
              process.env.NEXT_PUBLIC_RAPID_API_KEY !== undefined,
            NEXT_PUBLIC_RAPID_API_KEY_type: typeof process.env.NEXT_PUBLIC_RAPID_API_KEY,
            NEXT_PUBLIC_HYPHEN_KEY_defined: process.env['NEXT_PUBLIC-RAPID-API-KEY'] !==
              undefined,
            NEXT_PUBLIC_HYPHEN_KEY_type: typeof process.env['NEXT_PUBLIC-RAPID-API-KEY'],
            resolved_rapidApiKey_defined: rapidApiKey !== undefined,
            requested_url: url,
          },
          timestamp: Date.now(),
        }) + '\n'
      );
    }
  } catch (_) {}
  // #endregion

  await (typeof fetch === 'function'
    ? fetch('http://127.0.0.1:7242/ingest/c78fe130-57d4-4d35-a67f-5bf3e37d9bbd',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          location:'utils/fetchApi.js:1',
          message:'RapidAPI env presence before request',
          data:{
            NEXT_PUBLIC_RAPID_API_KEY_type: typeof process.env.NEXT_PUBLIC_RAPID_API_KEY,
            NEXT_PUBLIC_RAPID_API_KEY_defined: process.env.NEXT_PUBLIC_RAPID_API_KEY !== undefined,
            NEXT_PUBLIC_HYPHEN_KEY_type: typeof process.env['NEXT_PUBLIC-RAPID-API-KEY'],
            NEXT_PUBLIC_HYPHEN_KEY_defined: process.env['NEXT_PUBLIC-RAPID-API-KEY'] !== undefined,
            resolved_rapidApiKey_defined: rapidApiKey !== undefined,
            requested_url: url,
          },
          timestamp:Date.now(),
          hypothesisId:'H1-H3'
        })
      })
    : Promise.resolve()
  ).catch(()=>{});
  // #endregion

  const { data } = await axios.get((url), {
    headers: {
      'x-rapidapi-host': 'bayut.p.rapidapi.com',
      'x-rapidapi-key': rapidApiKey,
    },
  });
    
  return data;
}