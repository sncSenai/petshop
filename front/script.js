document.getElementById('cadastro-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('http://localhost:3000/cadastro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            const successMessage = document.getElementById('success-message');
            successMessage.classList.remove('hidden');

            this.reset();

            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 5000);
        } else {
            const error = await response.json();
            alert(`Erro ao cadastrar: ${error.message}`);
        }
    } catch (error) {
        console.error('Falha na comunicação com o servidor:', error);
        alert('Não foi possível conectar ao servidor. Tente novamente mais tarde.');
    }
});