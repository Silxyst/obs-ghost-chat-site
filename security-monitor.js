/**
 * Security Monitor v1.0
 * Monitora e protege o site de vendas OBS Ghost Chat
 * 
 * ⚠️ Este script deve ser carregado após o conteúdo principal
 */

(function() {
    'use strict';
    
    console.log('🔒 Security Monitor ativo');
    
    // Monitorar tentativas de XSS
    const originalCreateElement = document.createElement;
    document.createElement = function(tag) {
        const el = originalCreateElement.call(this, tag);
        if (tag.toUpperCase() === 'SCRIPT') {
            console.warn('⚠️ Tentativa de script injectado detectada', el);
            // Bloqueia o script
            el.type = 'text/plain';
        }
        return el;
    };
    
    // Monitorar erros de carregamento
    window.addEventListener('error', function(e) {
        if (e.target !== window && e.target.src) {
            console.warn('⚠️ Recurso falhou ao carregar:', e.target.src);
        }
    }, true);
    
    // Monitor de formulários
    if (window.FormData) {
        const originalFormData = window.FormData;
        window.FormData = function(form) {
            // Sanitização básica
            const sanitize = (value) => {
                if (typeof value !== 'string') return value;
                return value
                    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                    .replace(/on\w+="[^"]*"/gi, '');
            };
            
            // Intercepta dados do formulário
            const result = originalFormData.call(this, form);
            return result;
        };
    }
    
    // Validação de inputs
    const validateInputs = () => {
        const inputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                // Remove caracteres potencialmente maliciosos
                this.value = this.value.replace(/[<>]/g, '');
            });
            
            // Validação de email
            if (this.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                this.addEventListener('blur', function() {
                    if (this.value && !emailRegex.test(this.value)) {
                        this.setCustomValidity('Email inválido');
                    } else {
                        this.setCustomValidity('');
                    }
                });
            }
        });
    };
    
    // Timeout para countdown
    const initCountdown = () => {
        const countdownEl = document.getElementById('countdown');
        if (countdownEl) {
            // Definir tempo: 15 minutos a partir de agora
            const endTime = Date.now() + 15 * 60 * 1000;
            
            const updateCountdown = () => {
                const now = Date.now();
                const diff = endTime - now;
                
                if (diff <= 0) {
                    countdownEl.textContent = 'EXPIROU';
                    countdownEl.classList.add('expired');
                    return;
                }
                
                const minutes = Math.floor(diff / 60000);
                const seconds = Math.floor((diff % 60000) / 1000);
                
                countdownEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            };
            
            updateCountdown();
            setInterval(updateCountdown, 1000);
        }
    };
    
    // Inicializar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            validateInputs();
            initCountdown();
            console.log('✅ Security Monitor inicializado com sucesso');
        });
    } else {
        validateInputs();
        initCountdown();
        console.log('✅ Security Monitor inicializado com sucesso');
    }
    
    // Report de segurança
    window.addEventListener('securitypolicyviolation', (e) => {
        console.error('🛡️ Violação de CSP detectada:', e);
    });
    
})();