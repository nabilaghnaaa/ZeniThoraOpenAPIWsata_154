const db = require('../models');

const isAdmin = async (req, res, next) => {
    try {
        const user = await db.User.findByPk(req.user.id);
        
        if (user && user.email === 'RajaAdmin@AdminZT.com' && user.role === 'admin') {
            next();
        } else {
            return res.status(403).json({ 
                success: false, 
                message: "Akses ditolak! Hanya Raja Admin yang boleh masuk." 
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { isAdmin };