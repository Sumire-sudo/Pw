const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;
// Middleware
app.use(express.static('public'));
app.use(express.json());
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'contactform.html'));
});
app.post('/send-email', (req, res) => {
console.log(req.body);
res.send('Dados recebidos');
});
app.listen(PORT, () => {
console.log(`Servidor funconando na porta ${PORT}`);
});

// Função para verificar o reCAPTCHA
async function verifyRecaptcha(token) {
const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
const recaptchaUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${reca
ptchaSecret}&response=${token}`;
}
const response = await fetch(recaptchaUrl, { method: 'POST' });
const result = await response.json();
return result.success;