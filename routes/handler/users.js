const apiAdapter = require('./apiAdapter');
const {
    URL_SERVICE_USERS
} = process.env;

const api = apiAdapter(URL_SERVICE_USERS);

module.exports = {
    getAll: async (req, res) => {
        try {
            const users = await api.get('/');
            return res.json(users.data);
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
            const user = await api.get(`/${id}`);
            return res.json(user.data);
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
            const user = await api.post('/', req.body);
            return res.json(user.data);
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
            const user = await api.put(`/${id}`, req.body);
            return res.json(user.data);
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
            const user = await api.delete(`/${id}`);
            return res.json(user.data);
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