import { getSharedApiHandler } from '../server/index.js';

export default async function handler(req, res) {
  const handleApi = getSharedApiHandler();
  return handleApi(req, res, '/api/site-visit');
}
