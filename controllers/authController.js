const authService = require('../services/authService');
const db = require('../models');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

async function register(req, res) {
    try {
        await authService.register(db, req.body);
        res.status(201).json({ success: true, message: "User berhasil dibuat" });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;
        const user = await authService.login(db, email, password);
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ success: true, token });
    } catch (error) {
        res.status(401).json({ success: false, error: error.message });
    }
}

async function getProfile(req, res) {
    try {
        const user = await db.User.findByPk(req.user.id, {
            attributes: ['username', 'email', 'apiKey', 'role']
        });

        if (user.role === 'admin') user.apiKey = null;
        
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

async function regenerateApiKey(req, res) {
    try {
        const newKey = uuidv4();
        await db.User.update({ apiKey: newKey }, { where: { id: req.user.id } });
        res.json({ success: true, apiKey: newKey });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await db.User.findAll({ 
            attributes: ['id', 'username', 'email', 'apiKey', 'role', 'createdAt'] 
        });
        res.json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

async function updateUser(req, res) {
    try {
        const { id } = req.params;
        await db.User.update(req.body, { where: { id } });
        res.json({ success: true, message: "User berhasil diupdate" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

async function deleteUser(req, res) {
    try {
        const { id } = req.params;
        if (parseInt(id) === req.user.id) {
            return res.status(400).json({ success: false, message: "Tidak bisa menghapus diri sendiri!" });
        }
        await db.User.destroy({ where: { id } });
        res.json({ success: true, message: "User berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

module.exports = { 
    register, login, getProfile, 
    regenerateApiKey, getAllUsers, updateUser, deleteUser 
};