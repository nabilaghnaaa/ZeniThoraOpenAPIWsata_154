const axios = require('axios');

async function searchWisata(cityName) {
    const apiKey = process.env.RAPIDAPI_KEY;
    const host = process.env.TRIPADVISOR_HOST.replace(/^https?:\/\//, '');

    try {
        const cleanName = cityName.trim();
        const searchLoc = await axios.get(`https://${host}/api/v1/restaurant/searchLocation`, {
            params: { query: cleanName },
            headers: { 
                'x-rapidapi-key': apiKey, 
                'x-rapidapi-host': host 
            }
        });

        if (!searchLoc.data.data || searchLoc.data.data.length === 0) {
            throw new Error(`Kota "${cleanName}" tidak ditemukan.`);
        }

        const locationId = searchLoc.data.data[0].locationId;

        const resList = await axios.get(`https://${host}/api/v1/restaurant/searchRestaurants`, {
            params: { locationId: locationId },
            headers: { 
                'x-rapidapi-key': apiKey, 
                'x-rapidapi-host': host 
            }
        });

        const list = resList.data.data.data || [];

        return list.map(item => ({
            name: item.name,
            kinds: item.cuisine ? item.cuisine.map(c => c.name).join(', ') : 'Kuliner',
            dist: item.distanceString || 'Dekat lokasi'
        }));
    } catch (error) {
        console.error("Detail Error API:", error.response ? error.response.data : error.message);
        throw new Error(error.message);
    }
}

module.exports = { searchWisata };