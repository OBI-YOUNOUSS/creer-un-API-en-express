const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser les requêtes JSON
app.use(express.json());

// Stockage en mémoire pour les tâches
let taches = [];
let prochainId = 1;

// GET /tasks - Lister toutes les tâches
app.get('/tasks', (req, res) => {
    res.json({
        success: true,
        data: taches,
        count: taches.length
    });
});

// POST /tasks - Créer une nouvelle tâche
app.post('/tasks', (req, res) => {
    const { title, description, completed = false } = req.body;

    // Validation des champs requis
    if (!title) {
        return res.status(400).json({
            success: false,
            message: 'Le titre est requis'
        });
    }

    // Créer une nouvelle tâche
    const nouvelleTache = {
        id: prochainId++,
        title,
        description: description || '',
        completed: Boolean(completed),
        createdAt: new Date().toISOString()
    };

    // Ajouter au stockage
    taches.push(nouvelleTache);

    res.status(201).json({
        success: true,
        message: 'Tâche créée avec succès',
        data: nouvelleTache
    });
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
    console.log(`API disponible à : http://localhost:${PORT}/tasks`);
});

module.exports = app;


// commande pour ajouter une taches
//curl -X POST http://localhost:3000/tasks \
//   -H "Content-Type: application/json" \
//   -d '{
//     "title": "Apprendre Express",
//     "description": "Créer une API simple",
//     "completed": false
//   }'