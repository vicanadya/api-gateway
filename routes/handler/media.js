const apiAdapter = require('./apiAdapter');
const {
    URL_SERVICE_MEDIA
} = process.env;

const api = apiAdapter(URL_SERVICE_MEDIA);

module.exports = {
    getAll: async (req, res) => {
        try {
            const media = await api.get('/');
            return res.json(media.data);
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                return res.status(500).json({
                    status: 'error',
                    message: 'service unavailable'
                });
            }
            const { status, data } = error.response;
            return res.status(status).json(data);
        }
    },
    get: async (req, res) => {
        try {
            const id = req.params.id;
            const media = await api.get(`/${id}`);
            return res.json(media.data);
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                return res.status(500).json({
                    status: 'error',
                    message: 'service unavailable'
                });
            }
            const { status, data } = error.response;
            return res.status(status).json(data);
        }
    },
    create: async (req, res) => {
        try {
            const media = await api.post('/', req.body);
            return res.json(media.data);
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                return res.status(500).json({
                    status: 'error',
                    message: 'service unavailable'
                });
            }
            const { status, data } = error.response;
            return res.status(status).json(data);
        }
    },
    update: async (req, res) => {
        try {
            const id = req.params.id;
            const media = await api.put(`/${id}`, req.body);
            return res.json(media.data);
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                return res.status(500).json({
                    status: 'error',
                    message: 'service unavailable'
                });
            }
            const { status, data } = error.response;
            return res.status(status).json(data);
        }
    },
    destroy: async (req, res) => {
        try {
            const id = req.params.id;
            const media = await api.delete(`/${id}`);
            return res.json(media.data);
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                return res.status(500).json({
                    status: 'error',
                    message: 'service unavailable'
                });
            }
            const { status, data } = error.response;
            return res.status(status).json(data);
        }
    }
};