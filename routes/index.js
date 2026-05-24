var express = require('express');
var router = express.Router();
const axios = require('axios');

const API_MENTOR = process.env.URL_SERVICE_MENTOR || 'http://localhost:8000';

/* GET home page. */
router.get('/', function(req, res, next) {
    res.json({
        status: 'success',
        message: 'API Gateway is running',
        timestamp: new Date().toISOString()
    });
});

// GET all mentors
router.get('/mentors', async (req, res) => {
    try {
        const response = await axios.get(`${API_MENTOR}/api/mentor`);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            status: 'error',
            message: error.message
        });
    }
});

// POST create mentor
router.post('/mentors', async (req, res) => {
    try {
        const response = await axios.post(`${API_MENTOR}/api/mentor`, req.body);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            status: 'error',
            message: error.message
        });
    }
});

// GET mentor by id
router.get('/mentors/:id', async (req, res) => {
    try {
        const response = await axios.get(`${API_MENTOR}/api/mentor/${req.params.id}`);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            status: 'error',
            message: error.message
        });
    }
});

// PUT update mentor
router.put('/mentors/:id', async (req, res) => {
    try {
        const response = await axios.put(`${API_MENTOR}/api/mentor/${req.params.id}`, req.body);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            status: 'error',
            message: error.message
        });
    }
});

// DELETE mentor
router.delete('/mentors/:id', async (req, res) => {
    try {
        const response = await axios.delete(`${API_MENTOR}/api/mentor/${req.params.id}`);
        res.json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            status: 'error',
            message: error.message
        });
    }
});

module.exports = router;