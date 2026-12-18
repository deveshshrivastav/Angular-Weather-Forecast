
const PROXY_CONFIG = [
    {
        context: [
            "/weatherforecast"
        ],
        target: "https://localhost:7201",
        secure: false,
        changeOrigin: true
    }
];

module.exports = PROXY_CONFIG;
