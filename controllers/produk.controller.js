import { prisma } from "../lib/prisma.js";

// ======================
// CREATE (punya kamu)
// ======================
export const create = async (req, res) => {
  try {
    const { nama_produk, kategori, harga, stok } = req.body;

    if (!nama_produk || !kategori || !harga || !stok) {
      return res.status(400).json({
        message: "Semua field wajib diisi",
      });
    }

    const produk = await prisma.produk.create({
      data: {
        nama_produk,
        kategori,
        harga: parseInt(harga),
        stok: parseInt(stok),
      },
    });

    res.json({
      message: "Produk berhasil ditambahkan",
      data: produk,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// READ ALL
// ======================
export const getAll = async (req, res) => {
  try {
    const data = await prisma.produk.findMany();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// READ BY ID
// ======================
export const getById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const produk = await prisma.produk.findUnique({
      where: { id },
    });

    if (!produk) {
      return res.status(404).json({
        message: "Produk tidak ditemukan",
      });
    }

    res.json(produk);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// UPDATE
// ======================
export const update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama_produk, kategori, harga, stok } = req.body;

    const produk = await prisma.produk.update({
      where: { id },
      data: {
        nama_produk,
        kategori,
        harga: parseInt(harga),
        stok: parseInt(stok),
      },
    });

    res.json({
      message: "Produk berhasil diupdate",
      data: produk,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// DELETE
// ======================
export const remove = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.produk.delete({
      where: { id },
    });

    res.json({
      message: "Produk berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
