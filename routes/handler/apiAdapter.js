const axios = require('axios');

const apiAdapter = (baseURL) => {
    const instance = axios.create({
        baseURL: baseURL,
        timeout: parseInt(process.env.TIMEOUT) || 5000,
        headers: {
            'Content-Type': 'application/json'
        }
    });

    return instance;
};

module.exports = apiAdapter;