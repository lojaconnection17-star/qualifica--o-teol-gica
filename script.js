document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '5548996524566';

    const yearSpan = document.getElementById('ano');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    const telInput = document.getElementById('telefone');
    if (telInput) {
        telInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '').slice(0, 11);
            if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
            if (v.length > 10) v = `${v.slice(0, 10)}-${v.slice(10)}`;
            e.target.value = v;
        });
    }

    const form = document.getElementById('formCadastro');
    const msgBox = document.getElementById('statusMessage');
    if (!form) return;

    const showMessage = (type, text) => {
        msgBox.className = `message ${type}`;
        msgBox.textContent = text;
        msgBox.hidden = false;
        setTimeout(() => (msgBox.hidden = true), 5000);
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msgBox.hidden = true;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = '⏳ Abrindo WhatsApp...';

        try {
            const nome = form.nome.value.trim();
            const idade = form.idade.value || 'Não informado';
            const email = form.email.value.trim();
            const telefone = form.telefone.value || 'Não informado';

            const message =
                `📖 *Novo Cadastro - Academia Teológica*

👤 *Nome:* ${nome}
🎂 *Idade:* ${idade}
📧 *E-mail:* ${email}
📱 *Telefone:* ${telefone}

💡 _Enviado via site_`;

            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            const waWindow = window.open(waUrl, '_blank');

            if (!waWindow || waWindow.closed) {
                window.location.href = waUrl;
            }

            showMessage('success', '✅ Redirecionando para o WhatsApp...');
            form.reset();
        } catch (err) {
            showMessage('error', '❌ Não foi possível abrir o WhatsApp. Tente novamente.');
            console.error(err);
        } finally {
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = '📩 Enviar via WhatsApp';
            }, 1500);
        }
    });
});