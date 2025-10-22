import dotenv from 'dotenv';
dotenv.config();

const config = {
    // Configuration de base
    prefix: process.env.BOT_PREFIX || '+',
    owner: process.env.BOT_OWNER || '', // Sera défini via pairing code
    ownerName: process.env.BOT_OWNER_NAME || 'steph',
    
    // Session
    sessionDir: process.env.SESSION_DIR || 'session',
    
    // Serveur
    port: process.env.PORT || 3000,
    
    // Fonctionnalités (DÉSACTIVÉES par défaut)
    anticall: process.env.ANTICALL === 'true',
    autostatus: process.env.AUTOSTATUS === 'true',
    antidelete: process.env.ANTIDELETE === 'true',
    autoreact: process.env.AUTOREACT === 'true',
    autowrite: process.env.AUTOWRITE === 'true',
    
    // Protection groupes (DÉSACTIVÉES par défaut)
    antilink: process.env.ANTILINK === 'true',
    antispam: process.env.ANTISPAM === 'true',
    antimention: process.env.ANTIMENTION === 'true',
    antitag: process.env.ANTITAG === 'true',
    antidemote: process.env.ANTIDEMOTE === 'true',
    antipromote: process.env.ANTIPROMOTE === 'true',
   
    // Seuils protection
    antilinkThreshold: parseInt(process.env.ANTILINK_THRESHOLD) || 3,
    antispamThreshold: parseInt(process.env.ANTISPAM_THRESHOLD) || 5,

    updateZipUrl: process.env.UPDATE_ZIP_URL || "https://github.com/stephdev12/tengen_bot/archive/refs/heads/main.zip",
};

export default config;