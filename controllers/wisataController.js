const wisataService = require('../services/wisataService');

async function getWisataByCity(req, res) {
    try {
        const { kota } = req.query;
        
        const data = await wisataService.searchWisata(kota);
        
        res.status(200).json({ success: true, data: data });
    } catch (error) {
        console.error("❌ ERROR DI CONTROLLER:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
}

module.exports = { getWisataByCity };