const mediaAdapter = require('../mentors/media');

module.exports = async (req, res) => {
    try {
        const id = req.params.id;
        const media = await mediaAdapter.delete(`/${id}`);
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
};