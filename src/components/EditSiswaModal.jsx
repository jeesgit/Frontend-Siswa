import React, { useState, useEffect } from "react";
import axios from "axios";

function EditSiswaModal({editModal, onClose, onSuccess, editRow}) {

    if (!editRow) return null; // kalau modal false → tidak ditampilkan

          const [kode_siswa, setKodeSiswa] = useState(editRow.kode_siswa);
          const [nama_siswa, setNamaSiswa] = useState(editRow.nama_siswa);
          const [alamat_siswa, setAlamatSiswa] = useState(editRow.alamat_siswa);
          const [tgl_lahir, setTanggalLahir] = useState(editRow.tgl_lahir);
          const [jurusan, setJurusan] = useState(editRow.jurusan);
    
    const handleKodeSiswaChange = (e)=>{
        setKodeSiswa(e.target.value);
    }
    const handleNamaSiswaChange = (e)=>{
        setNamaSiswa(e.target.value);
    }
    const handleAlamatSiswaChange = (e)=>{
        setAlamatSiswa(e.target.value);
    }
    const handleTanggalLahirChange = (e)=>{
        setTanggalLahir(e.target.value);
    }
    const handleJurusanChange = (e)=>{
        setJurusan(e.target.value);
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
        await axios.put(`http://localhost:5000/api/siswa/${editRow.id}`, {
            kode_siswa:parseInt(kode_siswa),
            nama_siswa:nama_siswa,
            alamat_siswa:alamat_siswa,
            tgl_lahir:tgl_lahir,
            jurusan:jurusan,
        });
        onSuccess?.();   // refresh data di parent
        onClose?.();     // tutup modal
        } catch (err) {
        console.error("Gagal menambah siswa", err);
        }

    };

  return (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[999]">
      <div className="bg-white p-6 rounded-xl w-[400px] shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Update Siswa</h3>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          
          <div>
                <label className="block text-sm mb-1 font-medium">Kode Siswa</label>
                <input 
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none" 
                type="text"
                name="kode_siswa"
                value={kode_siswa}
                onChange={handleKodeSiswaChange}
                required
                />
          </div>

          <div>
                <label className="block text-sm mb-1 font-medium">Nama Siswa</label>
                <input 
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none" 
                type="text"
                name="nama_siswa"
                value={nama_siswa}
                onChange={handleNamaSiswaChange}
                required
                />
          </div>

          <div>
                <label className="block text-sm mb-1 font-medium">Alamat Siswa</label>
                <input 
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none" 
                type="text"
                name="alamat_siswa"
                value={alamat_siswa}
                onChange={handleAlamatSiswaChange}
                required
                />
          </div>

          <div>
                <label className="block text-sm mb-1 font-medium">Tanggal Lahir</label>
                <input 
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none" 
                type="date"
                name="tgl_lahir"
                value={tgl_lahir ? new Date(tgl_lahir).toISOString().split('T')[0]:''}
                onChange={handleTanggalLahirChange}
                required
                />
          </div>

          <div>
                <label className="block text-sm mb-1 font-medium">Jurusan</label>
                <select 
                className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none" 
                name="jurusan"
                value={jurusan}
                onChange={handleJurusanChange}
                required>
                <option value="">-- pilih --</option>
                <option value="Sistem Informasi" selected={jurusan === 'Sistem Informasi'}>Sistem Informasi</option>
                <option value="Teknik Informatika" selected={jurusan === 'Teknik Informatika'}>Teknik Informatika</option>
                </select>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button 
              type="button"
              className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-sm"
              onClick={onClose}
            >
              Batal
            </button>

            <button type="submit" className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 text-sm">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditSiswaModal
