/**
 * Navegação e controle de eventos.
 * Gerencia toque, timeout de inatividade e disparo de colunas no Arena.
 */

class NavigationController {
    constructor(config) {
        this.config = config;
        this.api = getResolumeAPI();
        this.inactivityTimer = null;
        this.isLoading = false;

        this.setupEventListeners();
        this.resetInactivityTimer();
        this.log('NavigationController inicializado');
    }

    log(message, data = null) {
        if (this.config.ui.debugMode) {
            console.log(`[Navigation] ${message}`, data || '');
        }
    }

    setupEventListeners() {
        ['touchstart', 'click', 'mousemove'].forEach(event => {
            document.addEventListener(event, () => this.resetInactivityTimer());
        });

        if (this.config.tablet.preventZoom) {
            document.addEventListener('touchmove', (e) => {
                if (e.touches.length > 1) e.preventDefault();
            }, { passive: false });
        }

        if (this.config.tablet.preventPullToRefresh) {
            let lastY = 0;
            document.addEventListener('touchstart', (e) => {
                lastY = e.touches[0].clientY;
            }, { passive: true });
            document.addEventListener('touchmove', (e) => {
                const currentY = e.touches[0].clientY;
                if (currentY > lastY && window.scrollY === 0) {
                    e.preventDefault();
                }
            }, { passive: false });
        }
    }

    resetInactivityTimer() {
        if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
        this.inactivityTimer = setTimeout(
            () => this.onInactivityTimeout(),
            this.config.ui.inactivityTimeout
        );
    }

    async onInactivityTimeout() {
        this.log('Timeout de inatividade — voltando ao standby');
        await this.triggerStandby();
        if (!window.location.pathname.endsWith('index.html') &&
            window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }

    async triggerStandby() {
        return this._triggerNamedColumn(
            this.config.clips.standby.column,
            'standby'
        );
    }

    async triggerVideoPrincipal() {
        return this._triggerNamedColumn(
            this.config.clips.videoPrincipal.column,
            'vídeo principal'
        );
    }

    async triggerBrand(brandKey) {
        const brand = this.config.brands[brandKey];
        if (!brand) {
            this.log(`Marca desconhecida: ${brandKey}`);
            return false;
        }
        return this._triggerNamedColumn(brand.column, brand.name);
    }

    async _triggerNamedColumn(column, label) {
        if (this.isLoading) {
            this.log('Já está carregando, ignorando...');
            return false;
        }

        this.isLoading = true;
        this.showLoading();

        try {
            this.log(`Disparando ${label} — coluna ${column}`);
            await this.api.triggerColumn(column);
            this.showSuccess();
            return true;
        } catch (error) {
            this.log(`Erro ao disparar ${label}:`, error);
            this.showError(this.config.messages.clipError);
            return false;
        } finally {
            this.isLoading = false;
            setTimeout(() => this.hideLoading(), 500);
        }
    }

    navigateTo(page) {
        this.log(`Navegando para: ${page}`);
        window.location.href = page;
    }

    showLoading() {
        if (!this.config.ui.showLoadingIndicator) return;
        let loader = document.getElementById('loading-indicator');
        if (!loader) {
            loader = document.createElement('div');
            loader.id = 'loading-indicator';
            loader.className = 'loading-overlay';
            loader.innerHTML = `
                <div class="loading-spinner"></div>
                <div class="loading-text">${this.config.messages.loading}</div>
            `;
            document.body.appendChild(loader);
        }
        loader.style.display = 'flex';
    }

    hideLoading() {
        const loader = document.getElementById('loading-indicator');
        if (loader) loader.style.display = 'none';
    }

    showSuccess() {
        document.querySelectorAll('.btn.is-active').forEach(btn => {
            btn.classList.add('is-success');
            setTimeout(() => btn.classList.remove('is-success'), 1000);
        });
    }

    showError(message) {
        let errorDiv = document.getElementById('error-message');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.id = 'error-message';
            errorDiv.className = 'error-toast';
            document.body.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
        errorDiv.classList.add('visible');
        setTimeout(() => errorDiv.classList.remove('visible'), 3000);
    }

    addTouchEffect(element) {
        element.addEventListener('touchstart', () => element.classList.add('is-pressed'), { passive: true });
        element.addEventListener('touchend', () => {
            setTimeout(() => element.classList.remove('is-pressed'), 150);
        }, { passive: true });
        element.addEventListener('touchcancel', () => element.classList.remove('is-pressed'), { passive: true });
    }
}

let navigationController = null;

function initializeNavigation(config) {
    navigationController = new NavigationController(config);
    return navigationController;
}

function getNavigationController() {
    if (!navigationController) {
        throw new Error('NavigationController não foi inicializado.');
    }
    return navigationController;
}
