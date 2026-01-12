const bcrypt = require('bcryptjs');

async function register(database, userData) {
    const { username, email, password } = userData;
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    return await database.User.create({
        username,
        email,
        password: hashedPassword
    });
}

async function login(database, email, password) {
    const user = await database.User.findOne({ where: { email } });
    if (!user) throw new Error('User tidak ditemukan');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Password salah');

    return user;
}

module.exports = { register, login };