import fs from 'fs/promises';
import path from 'path';

/**
 * API route for processing the "Book a 15 minute call" form.  
 *  
 * The endpoint accepts POST requests with a JSON body representing the
 * submitted form. A hidden "trap" field is used as a honeypot to deter bots:
 * if the field is filled in the submission will be rejected. Valid
 * submissions are appended to a JSON file under the `/data` directory.  
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res
      .status(405)
      .json({ message: 'Method not allowed, only POST is supported' });
  }

  const data = req.body;
  // Guard against empty or malformed payloads.
  if (!data || typeof data !== 'object') {
    return res.status(400).json({ message: 'Invalid submission' });
  }

  const { trap, ...payload } = data;
  // If the honeypot field has content treat it as bot spam and bail out.
  if (trap) {
    return res.status(400).json({ message: 'Bot submission detected' });
  }

  try {
    const dir = path.join(process.cwd(), 'data');
    await fs.mkdir(dir, { recursive: true });
    const filePath = path.join(dir, 'bookings.json');
    let existing = [];
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      existing = JSON.parse(raw);
    } catch (err) {
      // It's fine if the file doesn't exist yet.
      existing = [];
    }
    // Append the submission along with a timestamp.
    existing.push({ ...payload, createdAt: new Date().toISOString() });
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2));
    return res.status(200).json({ message: 'success' });
  } catch (err) {
    console.error('Error writing booking data', err);
    return res
      .status(500)
      .json({ message: 'Unable to save your request. Please try again later.' });
  }
}