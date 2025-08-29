// api/bfhl.js
const FULL_NAME_LOWER = "bevan_lege_george";
const DOB_DDMMYYYY = "22012005";
const EMAIL = "bevanlege.george2022@vitstudent.ac.in";
const ROLL_NUMBER = "22BRS1339";

const isLettersOnly = (s) => /^[A-Za-z]+$/.test(s);
const isDigitsOnly  = (s) => /^[0-9]+$/.test(s);
const altCapsReverse = (chars) =>
  chars.slice().reverse().map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({ is_success: false, error: "Use POST /bfhl" });
  }
  const user_id = `${FULL_NAME_LOWER}_${DOB_DDMMYYYY}`;

  try {
    const { data } = req.body || {};
    if (!Array.isArray(data)) {
      return res.status(200).json({
        is_success: false, user_id, email: EMAIL, roll_number: ROLL_NUMBER,
        odd_numbers: [], even_numbers: [], alphabets: [], special_characters: [],
        sum: "0", concat_string: "", error: "Invalid payload: 'data' must be an array of strings."
      });
    }

    const odd_numbers = [], even_numbers = [], alphabets = [], special_characters = [], allAlphaChars = [];
    let sum = 0;

    for (const item of data) {
      const str = String(item);
      for (const ch of str) if (/[A-Za-z]/.test(ch)) allAlphaChars.push(ch);

      if (isDigitsOnly(str)) {
        const n = Number(str); sum += n;
        (n % 2 === 0 ? even_numbers : odd_numbers).push(str);
      } else if (isLettersOnly(str)) {
        alphabets.push(str.toUpperCase());
      } else {
        special_characters.push(str);
      }
    }

    return res.status(200).json({
      is_success: true, user_id, email: EMAIL, roll_number: ROLL_NUMBER,
      odd_numbers, even_numbers, alphabets, special_characters,
      sum: String(sum), concat_string: altCapsReverse(allAlphaChars)
    });
  } catch {
    return res.status(200).json({
      is_success: false, user_id, email: EMAIL, roll_number: ROLL_NUMBER,
      odd_numbers: [], even_numbers: [], alphabets: [], special_characters: [],
      sum: "0", concat_string: "", error: "Server error"
    });
  }
}
