import { prisma } from "../lib/prisma.js";

export const createTransaksi = async (req, res) => {
  try {
    const { userId, produkId, qty } = req.body;

    // cek produk
    const produk = await prisma.produk.findUnique({
      where: { id: produkId },
    });

    if (!produk) {
      return res.status(404).json({
        message: "Produk tidak ditemukan",
      });
    }

    // cek stok
    if (produk.stok < qty) {
      return res.status(400).json({
        message: "Stok tidak cukup",
      });
    }

    // hitung total
    const total = produk.harga * qty;

    // simpan transaksi
    const transaksi = await prisma.transaksi.create({
      data: {
        userId,
        produkId,
        qty,
        total,
      },
    });

    // update stok (🔥 nilai plus)
    await prisma.produk.update({
      where: { id: produkId },
      data: {
        stok: {
          decrement: qty,
        },
      },
    });

    res.json({
      message: "Transaksi berhasil",
      data: transaksi,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
