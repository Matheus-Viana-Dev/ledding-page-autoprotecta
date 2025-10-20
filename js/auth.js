/**
 * Sistema de Autenticação AutoProtecta
 * Gerencia login, logout e proteção de rotas
 */

const Auth = {
    // Configurações
    config: {
        sessionKey: 'autoprotecta_session',
        userKey: 'autoprotecta_user',
        tokenExpiration: 24 * 60 * 60 * 1000, // 24 horas
    },

    // Usuários demo (substituir por API real em produção)
    demoUsers: [
        {
            id: 1,
            name: 'Admin AutoProtecta',
            email: 'admin@autoprotecta.com',
            password: 'admin123',
            role: 'admin'
        },
        {
            id: 2,
            name: 'Usuário Teste',
            email: 'usuario@teste.com',
            password: '123456',
            role: 'user'
        }
    ],

    /**
     * Realiza o login do usuário
     * @param {string} email - Email do usuário
     * @param {string} password - Senha do usuário
     * @param {boolean} remember - Lembrar usuário
     * @returns {boolean} - Sucesso ou falha do login
     */
    login(email, password, remember = false) {
        // Busca usuário (em produção, fazer chamada API)
        const user = this.demoUsers.find(
            u => u.email === email && u.password === password
        );

        if (user) {
            // Cria sessão
            const session = {
                userId: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                loginTime: new Date().getTime(),
                expiresAt: new Date().getTime() + this.config.tokenExpiration
            };

            // Armazena sessão
            const storage = remember ? localStorage : sessionStorage;
            storage.setItem(this.config.sessionKey, JSON.stringify(session));

            // Armazena dados do usuário
            const userData = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };
            storage.setItem(this.config.userKey, JSON.stringify(userData));

            return true;
        }

        return false;
    },

    /**
     * Realiza o logout do usuário
     */
    logout() {
        // Remove sessão de ambos os storages
        localStorage.removeItem(this.config.sessionKey);
        localStorage.removeItem(this.config.userKey);
        sessionStorage.removeItem(this.config.sessionKey);
        sessionStorage.removeItem(this.config.userKey);

        // Redireciona para login
        window.location.href = 'login.html';
    },

    /**
     * Verifica se o usuário está autenticado
     * @returns {boolean}
     */
    isAuthenticated() {
        const session = this.getSession();

        if (!session) {
            return false;
        }

        // Verifica se a sessão expirou
        const now = new Date().getTime();
        if (now > session.expiresAt) {
            this.logout();
            return false;
        }

        return true;
    },

    /**
     * Obtém a sessão atual
     * @returns {object|null}
     */
    getSession() {
        // Tenta obter de localStorage primeiro, depois sessionStorage
        let sessionStr = localStorage.getItem(this.config.sessionKey);
        if (!sessionStr) {
            sessionStr = sessionStorage.getItem(this.config.sessionKey);
        }

        if (sessionStr) {
            try {
                return JSON.parse(sessionStr);
            } catch (e) {
                console.error('Erro ao fazer parse da sessão:', e);
                return null;
            }
        }

        return null;
    },

    /**
     * Obtém os dados do usuário atual
     * @returns {object|null}
     */
    getUser() {
        // Tenta obter de localStorage primeiro, depois sessionStorage
        let userStr = localStorage.getItem(this.config.userKey);
        if (!userStr) {
            userStr = sessionStorage.getItem(this.config.userKey);
        }

        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (e) {
                console.error('Erro ao fazer parse do usuário:', e);
                return null;
            }
        }

        return null;
    },

    /**
     * Protege uma página, redirecionando para login se não autenticado
     */
    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
        }
    },

    /**
     * Redireciona para dashboard se já estiver autenticado
     * Útil para páginas de login/registro
     */
    redirectIfAuthenticated() {
        if (this.isAuthenticated()) {
            window.location.href = 'dashboard.html';
        }
    },

    /**
     * Atualiza o tempo de expiração da sessão
     */
    refreshSession() {
        const session = this.getSession();
        if (session) {
            session.expiresAt = new Date().getTime() + this.config.tokenExpiration;

            // Determina qual storage está sendo usado
            const storage = localStorage.getItem(this.config.sessionKey)
                ? localStorage
                : sessionStorage;

            storage.setItem(this.config.sessionKey, JSON.stringify(session));
        }
    },

    /**
     * Inicializa o sistema de autenticação
     * Deve ser chamado em todas as páginas protegidas
     */
    init() {
        // Atualiza sessão a cada interação do usuário
        ['click', 'keypress', 'scroll', 'mousemove'].forEach(event => {
            document.addEventListener(event, () => {
                if (this.isAuthenticated()) {
                    // Throttle - atualiza no máximo a cada 5 minutos
                    const lastRefresh = this._lastRefresh || 0;
                    const now = new Date().getTime();
                    if (now - lastRefresh > 5 * 60 * 1000) {
                        this.refreshSession();
                        this._lastRefresh = now;
                    }
                }
            }, { once: true });
        });
    }
};

// Inicializa automaticamente
Auth.init();

// Expõe globalmente
window.Auth = Auth;
