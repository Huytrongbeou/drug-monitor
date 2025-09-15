const express = require('express');
const route = express.Router();
const services = require('../services/render');
const validateDrug = require('../../middlewares/validateDrug');
const controller = require('../controller/controller');

// ===== Page routes =====
route.get('/', services.home);
route.get('/manage', services.manage);
route.get('/dosage', services.dosage);
route.get('/purchase', services.purchase);
route.get('/add-drug', services.addDrug);
route.get('/update-drug', services.updateDrug);

// ===== API routes for CRUD operations =====

// CREATE drug with validation middleware
route.post('/api/drugs', validateDrug, async(req, res, next) => {
    try {
        await controller.create(req, res);
    } catch (err) {
        next(err);
    }
});

// READ all drugs
route.get('/api/drugs', async(req, res, next) => {
    try {
        await controller.find(req, res);
    } catch (err) {
        next(err);
    }
});

// UPDATE drug with validation middleware
route.put('/api/drugs/:id', validateDrug, async(req, res, next) => {
    try {
        await controller.update(req, res);
    } catch (err) {
        next(err);
    }
});

// DELETE drug
route.delete('/api/drugs/:id', async(req, res, next) => {
    try {
        await controller.delete(req, res);
    } catch (err) {
        next(err);
    }
});

module.exports = route;