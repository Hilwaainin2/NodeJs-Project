const kabkoModel = require('../models/kabkoModel');

const getAll = async (req, res) => {
  try {
    const data = await kabkoModel.getAllKabko();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await kabkoModel.getKabkoById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: 'Kabko tidak ditemukan' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getByProvinsi = async (req, res) => {
  try {
    const data = await kabkoModel.getKabkoByProvinsi(req.params.id_provinsi);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await kabkoModel.createKabko(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await kabkoModel.updateKabko(req.params.id, req.body);

    if (!data) {
      return res.status(404).json({ message: 'Kabko tidak ditemukan' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await kabkoModel.deleteKabko(req.params.id);

    if (!data) {
      return res.status(404).json({ message: 'Kabko tidak ditemukan' });
    }

    res.json({ message: 'Kabko berhasil dihapus', data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAll, getById, getByProvinsi, create, update, remove };