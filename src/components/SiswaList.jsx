import React from "react";
import axios from 'axios';
import { useState, useEffect } from "react";
import AddSiswaModal from "./AddSiswaModal.jsx";
import EditSiswaModal from "./EditSiswaModal.jsx";

function SiswaList() {

    const [addModal, setAddModal] = useState(false);
    const [addRow, setAddRow] = useState(null);
    const [editModal, setEditModal] = useState(false);
    const [editRow, setEditRow] = useState(null);
    
    const [dataSiswa, setDataSiswa] = useState([]);

    //ambil data transaction dari server
    const fetchData = async () =>{
        const response = await axios.get(`http://localhost:5000/api/siswa`);
        setDataSiswa(response.data.data);
    } 

    useEffect(()=>{
        try{ 
            fetchData();
        }catch(err){
            console.error("Gagal mengambil data", err);
        }
    },[]);

    const deleteSiswa = async (siswaId)=>{
        try{
            await axios.delete(`http://localhost:5000/api/siswa/${siswaId}`);
            fetchData();
        }
        catch(err){
            console.error("Gagal menghapus data", err);
        }
    }

  return (
    <>
    <div className='flex flex-col ms-5 mt-5'>
      <div className='w-full'>
        <button className="bg-green-600 text-white font-bold px-3 py-2 rounded-md" onClick={()=>{setAddRow(null); setAddModal(true);}}>
            Add New
        </button>
        <div className="relative shadow rounded-md mt-2 overflow-hidden">
            <table className='w-full text-sm text-left border-collapse'>
                <thead className="text-sm bg-gray-200 text-gray-700">
                    <tr>
                        <th className='py-3 text-center'>Kode Siswa</th>
                        <th className='py-3'>Nama Siswa</th>
                        <th className='py-3'>Alamat Siswa</th>
                        <th className='py-3'>Tanggal Lahir</th>
                        <th className='py-3'>Jurusan</th>
                        <th className='py-3 text-center'>Aksi</th>
                    </tr>
                </thead>
                <tbody className='fs-6'>
                    {dataSiswa.map((siswa, index)=>{
                    let tanggalLahirSiswa = new Date(siswa.tgl_lahir);
                    tanggalLahirSiswa = tanggalLahirSiswa.getDate()+'-'+(tanggalLahirSiswa.getMonth()+1)+'-'+tanggalLahirSiswa.getFullYear();
                    return (
                    <tr key={siswa.id} className="border-b hover:bg-gray-100">
                        <td className='py-3 text-center'>{siswa.kode_siswa}</td>
                        <td className='py-3'>{siswa.nama_siswa}</td>
                        <td className='py-3'>{siswa.alamat_siswa}</td>
                        <td className='py-3'>{tanggalLahirSiswa}</td>
                        <td className='py-3'>{siswa.jurusan}</td>
                        <td className='py-3 text-center flex justify-center gap-2'>
                             <button className="bg-blue-600 text-white font-bold px-3 py-1 rounded-md" onClick={()=>{setEditModal(true); setEditRow(siswa);}}>
                                Edit
                             </button>
                            <button onClick={()=>{deleteSiswa(siswa.id)}} className="bg-red-600 text-white font-bold px-3 py-1 rounded-md">Delete</button>
                        </td>    
                    </tr>
                    )})}
                </tbody>
            </table>
        </div>
      </div>
    </div>

    <AddSiswaModal 
        addModal={addModal}
        onClose={()=>{setAddModal(false); setAddRow(null);}}
        onSuccess={fetchData}
    />

    <EditSiswaModal 
        editModal={editModal}
        editRow={editRow}
        onClose={()=>{setEditModal(false); setEditRow(null);}}
        onSuccess={fetchData}
    />

    </>
  )
}

export default SiswaList;
