/**
 * Resolume Arena REST API Wrapper
 * Comunicação com o web server interno do Arena (porta 8080).
 */

class ResolumeAPI {
    constructor(config) {
        this.baseUrl = config.server.apiBaseUrl;
        this.debugMode = config.ui.debugMode;
    }

    log(message, data = null) {
        if (this.debugMode) {
            console.log(`[ResolumeAPI] ${message}`, data || '');
        }
    }

    async request(endpoint, method = 'GET', body = null) {
        const url = `${this.baseUrl}${endpoint}`;
        const options = {
            method,
            headers: { 'Content-Type': 'application/json' }
        };
        if (body) options.body = JSON.stringify(body);

        this.log(`${method} ${endpoint}`);

        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const data = await response.json();
                this.log('Response:', data);
                return data;
            }
            return { success: true };
        } catch (error) {
            this.log('Error:', error.message);
            throw error;
        }
    }

    async triggerColumn(columnIndex) {
        return await this.request(`/composition/columns/${columnIndex}/connect`, 'POST');
    }

    async triggerClip(layerIndex, clipIndex) {
        return await this.request(`/composition/layers/${layerIndex}/clips/${clipIndex}/connect`, 'POST');
    }

    async clearLayer(layerIndex) {
        return await this.request(`/composition/layers/${layerIndex}/clear`, 'POST');
    }

    async getComposition() {
        return await this.request('/composition');
    }

    async checkConnection() {
        try {
            await this.request('/product');
            return true;
        } catch (error) {
            return false;
        }
    }

    async getProductInfo() {
        return await this.request('/product');
    }
}

let resolumeApi = null;

function initializeResolumeAPI(config) {
    resolumeApi = new ResolumeAPI(config);
    return resolumeApi;
}

function getResolumeAPI() {
    if (!resolumeApi) {
        throw new Error('ResolumeAPI não foi inicializada. Chame initializeResolumeAPI() primeiro.');
    }
    return resolumeApi;
}
