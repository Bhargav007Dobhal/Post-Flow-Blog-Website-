// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const db = require('../models/db');

// exports.register = (req, res) => {
//   const { username, password } = req.body;
//   bcrypt.hash(password, 10, (err, hashedPassword) => {
//     if (err) return res.status(500).json({ msg: 'Error hashing password' });

//     db.query(
//       'INSERT INTO users (username, password) VALUES (?, ?)',
//       [username, hashedPassword],
//       (err, result) => {
//         if (err) return res.status(400).json({ msg: 'Username already exists' });

//         const token = jwt.sign({ id: result.insertId }, process.env.JWT_SECRET, { expiresIn: '1h' });
//         res.json({ token });
//       }
//     );
//   });
// };

// exports.login = (req, res) => {
//   const { username, password } = req.body;
//   db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
//     if (err || results.length === 0) return res.status(400).json({ msg: 'User not found' });

//     const user = results[0];
//     bcrypt.compare(password, user.password, (err, isMatch) => {
//       if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
//       res.json({ token });
//     });
//   });
// };
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');

exports.register = (req, res) => {
  const { username, password } = req.body;
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ msg: 'Error hashing password' });

    db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword],
      (err, result) => {
        if (err) return res.status(400).json({ msg: 'Username already exists' });

        const token = jwt.sign({ id: result.insertId, username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
      }
    );
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err || results.length === 0) return res.status(400).json({ msg: 'User not found' });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    });
  });
};