const { validate } = require('deep-email-validator');
const contactForm = document.querySelector('.contact-form');
const name = document.getElementById('name');
const email = document.getElementById('email');
const subject = document.getElementById('subject');
const message = document.getElementById('message');
contactForm.addEventListener('submit', async (e) => {
e.preventDefault();  // Impede a submissão padrão do formulário
// Obter o token do reCAPTCHA
const recaptchaToken = grecaptcha.getResponse();
if (!recaptchaToken) {
alert('Por favor, complete o reCAPTCHA');
return;  // Sai da função cedo se o reCAPTCHA não for concluído
}
const formData = {
name: name.value,
email: email.value,
subject: subject.value,
message: message.value,
'g-recaptcha-response': recaptchaToken
};
const formData = {
name: name.value,
email: email.value,
subject: subject.value,
message: message.value
};
try {
const response = await fetch('/send-email', {
method: 'POST',
headers: {
'Content-Type': 'application/json'
},
body: JSON.stringify(formData)
});
// Aguarda a resposta JSON ser analisada
const result = await response.json();
submit
 foi
if (!response.ok) {
// Se a resposta não estiver OK, lida com isso mostrando um alerta
alert(`Falha ao enviar mensagem: ${result.message}`);
return;  // Sai da função cedo se houver um erro
}
// Verifica o status específico da aplicação no JSON quando a resposta está OK
if (result.status === 'success') {
alert('Email sent');
// Faz reset dos campos do formulário após submissão bem-sucedida
name.value = '';
email.value = '';
subject.value = '';
message.value = '';
} else {
// Lida com falha no nível da aplicação não capturada por response.ok
alert('Falha na operação: ' + result.message);
}
} catch (error) {
// Lida com qualquer exceção que ocorra durante o fetch
console.error('Erro:', error);
alert('Erro de rede ou não é possível conectar ao servidor');
}
});
// Endpoint para lidar com submissão de formulário e enviar email
app.post('/send-email', async (req, res) => {
const { name, email, subject, message } = req.body;
if (!name || !email || !subject || !message) {
return res.status(400).json({ status: 'error', message: 'Campos obrigatórios faltando!' })
}
// Valida o email
const validationResult = await validate(email);
if (!validationResult.valid) {
return res.status(400).json({
status: 'error',
message: 'Email não é válido. Por favor, tente novamente!',
reason: validationResult.reason
});
}
// Lógica de envio de email
// Resposta de placeholder para uma submissão de email bem-sucedida
res.status(200).json({
status: 'success',
message: 'Email enviado com sucesso'
});
});
