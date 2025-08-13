const fullName = "aayush_sharma";
const dob = "29072005";
const email = "aayush@xyz.com";
const rollNumber = "23BCS1234";

function isNumeric(str) {
  return /^[0-9]+$/.test(str);
}

function isAlpha(str) {
  return /^[a-zA-Z]+$/.test(str);
}

function isSpecialChar(str) {
  return !isNumeric(str) && !isAlpha(str);
}

export default function bfhlHandler(req, res) {
  try {
    const { data } = req.body;
    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input. Expected 'data' to be an array."
      });
    }

    const user_id = `${fullName}_${dob}`;
    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let letters = [];

    for (let item of data) {
      if (isNumeric(item)) {
        const num = parseInt(item);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
      } else if (isAlpha(item)) {
        alphabets.push(item.toUpperCase());
        letters.push(...item.split(''));
      } else {
        special_characters.push(item);
      }
    }

    letters = letters.filter(c => /^[a-zA-Z]$/.test(c)).reverse();
    let concat_string = '';
    for (let i = 0; i < letters.length; i++) {
      concat_string += i % 2 === 0
        ? letters[i].toUpperCase()
        : letters[i].toLowerCase();
    }

    return res.status(200).json({
      is_success: true,
      user_id,
      email,
      roll_number: rollNumber,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: "Server error",
      error: error.message
    });
  }
}
