const pesertaModel = require('../models/pesertaModel');

const getAll = async (req, res) => {
  try {
    const data = await pesertaModel.getAllPeserta();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await pesertaModel.getPesertaById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await pesertaModel.createPeserta(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await pesertaModel.updatePeserta(req.params.id, req.body);

    if (!data) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await pesertaModel.deletePeserta(req.params.id);

    if (!data) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' });
    }

    res.json({ message: 'Peserta berhasil dihapus', data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };