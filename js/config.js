/**
 * JHSF Aviation Show — Tablet Interface
 * Resolume Arena Interactive Controller
 *
 * Mapeamento de colunas do Resolume Arena:
 *   1   → Vídeo de espera (standby)
 *   2   → Vídeo institucional JHSF (INICIAR VÍDEO)
 *   3   → Boa Vista Estates
 *   4   → Fazenda Santa Helena
 *   5   → Reserva Cidade Jardim
 *   6   → São Paulo Surf Club Residences
 *   7   → JHSF Fasano Sardegna
 *   8   → Boa Vista Village
 *   9   → Fasano Las Piedras
 *  10   → JHSF Clubs
 *
 * Editar `server.ip` para o IP da máquina que roda o Arena antes do deploy.
 */

const CONFIG = {
    server: {
        ip: '192.168.1.107',
        port: 8080,

        get apiBaseUrl() {
            return `http://${this.ip}:${this.port}/api/v1`;
        },
        get webBaseUrl() {
            return `http://${this.ip}:${this.port}`;
        }
    },

    clips: {
        standby: {
            column: 1,
            description: 'Vídeo de espera (loop ambiente)',
            isColumn: true
        },
        videoPrincipal: {
            column: 2,
            description: 'Vídeo institucional JHSF (INICIAR VÍDEO)',
            isColumn: true
        }
    },

    // 8 marcas — ordem visual da grade 4×2 da TELA 2.
    // Linha 1: Estates · Santa Helena · Reserva · Surf Club Residences
    // Linha 2: Fasano Sardegna · Boa Vista Village · Las Piedras · Clubs
    brands: {
        estates: {
            name: 'BOA VISTA ESTATES',
            column: 3,
            logo: 'assets/brands/estates.png'
        },
        santaHelena: {
            name: 'FAZENDA SANTA HELENA',
            column: 4,
            logo: 'assets/brands/santa-helena.png'
        },
        reserva: {
            name: 'RESERVA CIDADE JARDIM',
            column: 5,
            logo: 'assets/brands/reserva-cidade-jardim.png'
        },
        surfClubResidences: {
            name: 'SÃO PAULO SURF CLUB RESIDENCES',
            column: 6,
            logo: 'assets/brands/surf-club-residences.png'
        },
        fasanoSardegna: {
            name: 'JHSF FASANO SARDEGNA',
            column: 7,
            logo: 'assets/brands/fasano-sardegna.png'
        },
        boaVistaVillage: {
            name: 'BOA VISTA VILLAGE',
            column: 8,
            logo: 'assets/brands/boa-vista-village.png'
        },
        lasPiedras: {
            name: 'FASANO LAS PIEDRAS',
            column: 9,
            logo: 'assets/brands/fasano-las-piedras.png'
        },
        clubs: {
            name: 'JHSF CLUBS',
            column: 10,
            logo: 'assets/brands/clubs.png'
        }
    },

    // Logo principal usado no título das duas telas
    logo: 'assets/brands/JHSF.png',

    ui: {
        inactivityTimeout: 660000, // 11 min até voltar ao standby
        transitionDuration: 300,
        showLoadingIndicator: true,
        touchFeedbackSound: false,
        debugMode: true
    },

    tablet: {
        width: 2560,
        height: 1600,
        orientation: 'landscape',
        preventZoom: true,
        preventPullToRefresh: true
    },

    messages: {
        connectionError: 'Erro de conexão com o servidor',
        clipError: 'Não foi possível iniciar o conteúdo',
        loading: 'Carregando…',
        timeout: 'Tempo esgotado, tente novamente'
    }
};

Object.freeze(CONFIG);
Object.freeze(CONFIG.server);
Object.freeze(CONFIG.clips);
Object.freeze(CONFIG.brands);
Object.freeze(CONFIG.ui);
Object.freeze(CONFIG.tablet);
Object.freeze(CONFIG.messages);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
