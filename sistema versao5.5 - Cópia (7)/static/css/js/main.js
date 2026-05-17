/* ============================================================
   SISTEMA EMBARCADO - MONITORAMENTO ELÉTRICO
   Universidade Rovuma - Faculdade de Engenharia
   JavaScript Principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================================
    // MENU MOBILE
    // ============================================================
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // ============================================================
    // FECHAR ALERTAS
    // ============================================================
    const closeAlerts = document.querySelectorAll('.close-alert');
    closeAlerts.forEach(btn => {
        btn.addEventListener('click', function() {
            this.parentElement.style.opacity = '0';
            setTimeout(() => {
                this.parentElement.remove();
            }, 300);
        });
    });
    
    // ============================================================
    // ATUALIZAR HORA EM TEMPO REAL
    // ============================================================
    function updateTime() {
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            timeElement.textContent = `${hours}:${minutes}:${seconds}`;
        }
    }
    
    setInterval(updateTime, 1000);
    updateTime();
    
    // ============================================================
    // ATUALIZAR DATA
    // ============================================================
    function updateDate() {
        const dateElement = document.getElementById('current-date');
        if (dateElement) {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, '0');
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const year = now.getFullYear();
            dateElement.textContent = `${day}/${month}/${year}`;
        }
    }
    
    updateDate();
    
    // ============================================================
    // ANIMAÇÃO DE ENTRADA DOS CARDS
    // ============================================================
    const cards = document.querySelectorAll('.section-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // ============================================================
    // TOOLTIP PARA BOTÕES
    // ============================================================
    const actionButtons = document.querySelectorAll('.acao-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // ============================================================
    // CONFIRMAÇÃO PARA AÇÕES CRÍTICAS
    // ============================================================
    const criticalButtons = document.querySelectorAll('.btn-desligar');
    criticalButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const confirmar = confirm('Tem certeza que deseja DESLIGAR este equipamento?');
            if (!confirmar) {
                e.preventDefault();
                e.stopPropagation();
            }
        });
    });
    
    // ============================================================
    // ATUALIZAÇÃO DINÂMICA DOS DADOS (DASHBOARD)
    // ============================================================
    if (document.querySelector('.status-geral')) {
        setInterval(() => {
            fetch('/api/dados')
                .then(response => response.json())
                .then(data => {
                    // Atualizar status geral
                    const statusText = document.querySelector('.status-text');
                    const statusDot = document.querySelector('.status-dot-large');
                    
                    if (statusText && statusDot) {
                        statusText.textContent = data.resumo.status_geral;
                        statusText.className = 'status-text';
                        statusDot.className = 'status-dot-large';
                        
                        if (data.resumo.status_geral === 'ATENÇÃO') {
                            statusText.classList.add('atencao');
                            statusDot.classList.add('atencao');
                        } else if (data.resumo.status_geral === 'CRÍTICO') {
                            statusText.classList.add('critico');
                            statusDot.classList.add('critico');
                        }
                    }
                    
                    // Atualizar badge de alarmes
                    const alarmeBadge = document.getElementById('alarme-badge');
                    if (alarmeBadge && data.resumo.alertas > 0) {
                        alarmeBadge.textContent = data.resumo.alertas;
                        alarmeBadge.style.display = 'inline-flex';
                    } else if (alarmeBadge) {
                        alarmeBadge.style.display = 'none';
                    }
                })
                .catch(error => console.error('Erro ao atualizar dados:', error));
        }, 5000);
    }
    
    // ============================================================
    // GRÁFICOS SIMPLES (SE HOUVER CANVAS)
    // ============================================================
    const charts = document.querySelectorAll('.simple-chart');
    charts.forEach(chart => {
        const ctx = chart.getContext('2d');
        if (ctx) {
            // Configuração básica para futuros gráficos
            chart.style.width = '100%';
            chart.style.height = '200px';
        }
    });
    
    // ============================================================
    // FILTROS DE TABELA
    // ============================================================
    const filterInputs = document.querySelectorAll('.table-filter');
    filterInputs.forEach(input => {
        input.addEventListener('input', function() {
            const filter = this.value.toLowerCase();
            const table = this.closest('.section-card').querySelector('.data-table tbody');
            const rows = table.querySelectorAll('tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(filter) ? '' : 'none';
            });
        });
    });
    
    // ============================================================
    // EFEITO DE DIGITAÇÃO NO TÍTULO
    // ============================================================
    const pageTitle = document.querySelector('.page-title h2');
    if (pageTitle && !sessionStorage.getItem('titleAnimated')) {
        const text = pageTitle.textContent;
        pageTitle.textContent = '';
        let i = 0;
        
        const typeWriter = setInterval(() => {
            if (i < text.length) {
                pageTitle.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
                sessionStorage.setItem('titleAnimated', 'true');
            }
        }, 50);
    }
    
    // ============================================================
    // SCROLL SUAVE
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    console.log('🚀 Sistema de Monitoramento Elétrico - Universidade Rovuma');
    console.log('📡 Sistema inicializado com sucesso!');
});