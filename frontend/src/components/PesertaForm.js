'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createPeserta,
  updatePeserta,
  getProvinsi,
  getKabkoByProvinsi,
} from '../lib/api';

export default function PesertaForm({ initialData = null, isEdit = false }) {
  const router = useRouter();

  const [form, setForm] = useState({
    nama: '',
    tempatlahir: '',
    tanggallahir: '',
    agama: '',
    alamat: '',
    telepon: '',
    jk: '',
    hobi: '',
    foto: '',
    idkabko: '',
  });

  const [provinsi, setProvinsi] = useState([]);
  const [kabko, setKabko] = useState([]);
  const [selectedProvinsi, setSelectedProvinsi] = useState('');

  useEffect(() => {
    async function loadProvinsi() {
      try {
        const data = await getProvinsi();
        setProvinsi(data);
      } catch (error) {
        alert(error.message);
      }
    }
    loadProvinsi();
  }, []);

  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || '',
        tempatlahir: initialData.tempatlahir || '',
        tanggallahir: initialData.tanggallahir
          ? initialData.tanggallahir.substring(0, 10)
          : '',
        agama: initialData.agama || '',
        alamat: initialData.alamat || '',
        telepon: initialData.telepon || '',
        jk: initialData.jk ? String(initialData.jk) : '',
        hobi: initialData.hobi || '',
        foto: initialData.foto || '',
        idkabko: initialData.idkabko || '',
      });

      // Pre-load kabko list based on the peserta's province
      if (initialData.id_provinsi) {
        setSelectedProvinsi(String(initialData.id_provinsi));
        getKabkoByProvinsi(initialData.id_provinsi)
          .then(setKabko)
          .catch((err) => console.error('Gagal load kabko:', err));
      }
    }
  }, [initialData]);

  async function handleProvinsiChange(e) {
    const idProvinsi = e.target.value;
    setSelectedProvinsi(idProvinsi);
    setForm((prev) => ({ ...prev, idkabko: '' }));

    if (!idProvinsi) {
      setKabko([]);
      return;
    }

    try {
      const data = await getKabkoByProvinsi(idProvinsi);
      setKabko(data);
    } catch (error) {
      alert(error.message);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Only convert integer fields from empty string to null
    const integerFields = ['idkabko', 'jk'];
    const sanitized = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        value === '' && integerFields.includes(key) ? null : value,
      ])
    );

    try {
      if (isEdit && initialData?.id) {
        await updatePeserta(initialData.id, sanitized);
        alert('Data berhasil diubah');
      } else {
        await createPeserta(sanitized);
        alert('Data berhasil ditambahkan');
      }

      router.push('/peserta');
      router.refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-slate-500';
  const labelClass = 'mb-1 block text-sm font-medium text-slate-700';

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Nama</label>
          <input className={inputClass} type="text" name="nama" value={form.nama} onChange={handleChange} required />
        </div>

        <div>
          <label className={labelClass}>Tempat Lahir</label>
          <input className={inputClass} type="text" name="tempatlahir" value={form.tempatlahir} onChange={handleChange} required />
        </div>

        <div>
          <label className={labelClass}>Tanggal Lahir</label>
          <input className={inputClass} type="date" name="tanggallahir" value={form.tanggallahir} onChange={handleChange} required />
        </div>

        <div>
          <label className={labelClass}>Agama</label>
          <input className={inputClass} type="text" name="agama" value={form.agama} onChange={handleChange} required />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Alamat</label>
          <textarea className={inputClass} name="alamat" value={form.alamat} onChange={handleChange} required />
        </div>

        <div>
          <label className={labelClass}>Telepon</label>
          <input className={inputClass} type="text" name="telepon" value={form.telepon} onChange={handleChange} required />
        </div>

        <div>
          <label className={labelClass}>Jenis Kelamin</label>
          <select className={inputClass} name="jk" value={form.jk} onChange={handleChange} required>
            <option value="">-- Pilih --</option>
            <option value="1">Laki-laki</option>
            <option value="2">Perempuan</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Hobi</label>
          <input className={inputClass} type="text" name="hobi" value={form.hobi} onChange={handleChange} />
        </div>

        <div>
          <label className={labelClass}>Foto</label>
          <input className={inputClass} type="text" name="foto" value={form.foto} onChange={handleChange} />
        </div>

        <div>
          <label className={labelClass}>Provinsi</label>
          <select className={inputClass} value={selectedProvinsi} onChange={handleProvinsiChange} required>
            <option value="">-- Pilih Provinsi --</option>
            {provinsi.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Kabko</label>
          <select className={inputClass} name="idkabko" value={form.idkabko} onChange={handleChange} required>
            <option value="">-- Pilih Kabko --</option>
            {kabko.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="rounded-xl bg-slate-900 px-5 py-2.5 font-medium text-white hover:bg-slate-700"
      >
        {isEdit ? 'Update' : 'Simpan'}
      </button>
    </form>
  );
}