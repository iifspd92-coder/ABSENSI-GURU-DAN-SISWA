import React from 'react';
import { UserType, Teacher, Student } from '../types';

interface Props {
  userType: UserType;
  data: Teacher[] | Student[];
  setData: (d: any[]) => void;
}

const DataManagement: React.FC<Props> = ({ userType, data }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Data {userType === UserType.Teacher ? 'Guru' : 'Siswa'}</h2>
      <div className="bg-white p-4 rounded shadow">
        <p>Jumlah: {data.length}</p>
        <table className="min-w-full mt-4">
          <thead><tr><th>Nama</th><th>Info</th></tr></thead>
          <tbody>
            {data.map((row:any) => (
              <tr key={row.id}><td>{row.name}</td><td>{row.position || row.className || '-'}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataManagement;
