
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    menuToggle.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', () => {
    const bubble = document.getElementById('whatsapp-bubble');
    if (bubble) {
        bubble.classList.add('show');
        setTimeout(() => {
            bubble.classList.remove('show');
        }, 5000);
    }
});

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ... (Seu código anterior do menuToggle e scroll) ...

// Toggle do dropdown no Mobile
const dropbtn = document.querySelector('.dropbtn');

dropbtn.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation(); // Impede que o clique feche o menu mobile
        dropbtn.parentElement.classList.toggle('active');
    }
});

// Ajuste para fechar o menu ao clicar nos links internos do dropdown
const dropdownLinks = document.querySelectorAll('.dropdown-content a');
dropdownLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        menuToggle.classList.remove('active');
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
        }
    });
});

const hiddenElements = document.querySelectorAll('.feature, .step, .pricing-card, .hero-text');
hiddenElements.forEach((el) => {
    el.classList.add('hidden'); // Adiciona a classe base via JS
    observer.observe(el);
});


// OBJETO DE DADOS ÚNICO (Para não dar erro de duplicação)
const baseDeDados = {
    // Públicos
    "Barbearias e Salões": { lista: ["Lembretes WhatsApp", "Gestão de comissão", "Histórico de cortes"] },
    "Clínicas e Consultórios": { lista: ["Prontuário digital", "Gestão de retornos", "Confirmação SMS"] },
    "Personal Trainers e Estúdios": { lista: ["Check-in QR Code", "Controle de pacotes", "Gestão de turmas"] },
    "Prestadores de Serviços": { lista: ["Link na Bio", "Pagamento antecipado", "Gestão de agenda móvel"] },

    // Funcionalidades
    "Agendamento Online 24h.": { desc: "Seu cliente agenda a qualquer hora, reduzindo chamadas manuais e aumentando sua produtividade." },
    "Cadastro de Clientes.": { desc: "Mantenha uma base de dados organizada com histórico de preferências e contatos." },
    "Painel Administrativo Intuitivo.": { desc: "Visualize faturamento, ocupação da agenda e performance em tempo real." },
    "Sistema Personalizado.": { desc: "O sistema se adapta às cores e regras específicas do seu modelo de negócio." },
    "Segurança e Confiabilidade.": { desc: "Backups diários e criptografia para garantir que sua agenda nunca pare." },
    "Gestão Completa de Horários.": { desc: "Controle pausas, feriados e horários de múltiplos profissionais em um só lugar." }
};

// Lógica do Modal Público
document.querySelectorAll(".publico-card").forEach(card => {
    card.addEventListener("click", () => {
        const titulo = card.querySelector("h3").innerText;
        const dados = baseDeDados[titulo];

        document.getElementById("modal-title").innerText = titulo;
        document.getElementById("modal-icon").className = card.querySelector("i").className;
        document.getElementById("modal-description").innerText = card.querySelector("p").innerText;

        const listaUI = document.getElementById("modal-features");
        listaUI.innerHTML = "";
        if (dados && dados.lista) {
            dados.lista.forEach(item => {
                let li = document.createElement("li");
                li.innerText = item;
                listaUI.appendChild(li);
            });
        }
        document.getElementById("modal-publico").style.display = "flex";
    });
});

// Lógica do Modal Funcionalidades
document.querySelectorAll(".func-item").forEach(item => {
    item.addEventListener("click", () => {
        const titulo = item.querySelector("h3").innerText;
        const dados = baseDeDados[titulo];

        document.getElementById("func-modal-title").innerText = titulo;
        document.getElementById("func-modal-icon").className = item.querySelector("i").className;
        document.getElementById("func-modal-description").innerText = dados ? dados.desc : "Detalhes em breve.";

        document.getElementById("modal-func").style.display = "flex";
    });
});

// Fechar Modais
document.querySelectorAll(".close-modal").forEach(btn => {
    btn.onclick = () => {
        document.getElementById("modal-publico").style.display = "none";
        document.getElementById("modal-func").style.display = "none";
    }
});

window.onclick = (event) => {
    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }
};

document.querySelectorAll('.publico-card, .func-item').forEach((el) => {
    observer.observe(el);
});


document.addEventListener('DOMContentLoaded', () => {
            const bubble = document.getElementById('whatsapp-bubble');
            if (bubble) {
                bubble.classList.add('show');
                setTimeout(() => {
                    bubble.classList.remove('show');
                }, 5000);
            }
        });