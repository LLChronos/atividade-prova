const express = require('express');
const bodyParser = require('express').json;
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser());

function sendValidationErrors(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  return null;
}

app.post('/api/register',
  body('name').trim().isLength({ min: 3 }).withMessage('Nome deve ter pelo menos 3 caracteres'),
  body('email').isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Senha deve ter pelo menos 8 caracteres')
    .matches(/[0-9]/).withMessage('Senha deve conter ao menos um dígito')
    .matches(/[A-Z]/).withMessage('Senha deve conter ao menos uma letra maiúscula'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) throw new Error('Confirmação de senha não confere');
    return true;
  }),
  (req, res) => {
    const errResp = sendValidationErrors(req, res);
    if (errResp) return;

    const { name, email, password } = req.body;

    // check existing
    db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
      if (err) return res.status(500).json({ error: 'Erro ao consultar banco de dados' });
      if (row) return res.status(409).json({ error: 'E-mail já cadastrado' });

      const password_hash = bcrypt.hashSync(password, 10);
      const stmt = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)');
      stmt.run([name, email, password_hash], function (e) {
        if (e) return res.status(500).json({ error: 'Erro ao salvar usuário' });
        return res.status(201).json({ message: 'Usuário registrado com sucesso' });
      });
    });
  }
);

app.post('/api/login',
  body('email').isEmail().withMessage('E-mail inválido').normalizeEmail(),
  body('password').notEmpty().withMessage('Senha é obrigatória'),
  (req, res) => {
    const errResp = sendValidationErrors(req, res);
    if (errResp) return;

    const { email, password } = req.body;
    db.get('SELECT id, name, email, password_hash FROM users WHERE email = ?', [email], (err, user) => {
      if (err) return res.status(500).json({ error: 'Erro ao consultar banco de dados' });
      if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });

      const ok = bcrypt.compareSync(password, user.password_hash);
      if (!ok) return res.status(401).json({ error: 'Credenciais inválidas' });

      // For the exercise we return a small user object (no tokens)
      return res.json({ id: user.id, name: user.name, email: user.email });
    });
  }
);

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Erro interno no servidor' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
