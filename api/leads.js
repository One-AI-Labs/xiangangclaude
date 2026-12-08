import { saveLead } from '../server.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ok:false,error:'method_not_allowed'});
  }
  try {
    await saveLead(req, res);
  } catch (error) {
    res.status(error.status || 503).json({ok:false,error:error.status ? error.message : 'lead_storage_unavailable'});
  }
}
