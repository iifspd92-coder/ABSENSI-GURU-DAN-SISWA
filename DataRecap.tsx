import React, { useState, useMemo } from 'react';
import { UserType, AttendanceRecord } from '../types';

interface Props {
  teacherAttendance: AttendanceRecord[];
  studentAttendance: AttendanceRecord[];
}

const DataRecap: React.FC<Props> = ({ teacherAttendance, studentAttendance }) => {
  const [recapType, setRecapType] = useState<UserType>(UserType.Teacher);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const source = recapType === UserType.Teacher ? teacherAttendance : studentAttendance;
  const filtered = useMemo(() => {
    return source.filter(r => r.date === date);
  }, [source, date]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Rekap Data Absensi</h2>

      <div className="bg-white p-4 rounded shadow">
        <div className="flex gap-4 items-end">
          <div>
            <label className="block text-sm">Jenis</label>
            <select value={recapType} onChange={e => setRecapType(e.target.value as UserType)} className="p-2 border">
              <option value={UserType.Teacher}>Guru</option>
              <option value={UserType.Student}>Siswa</option>
            </select>
          </div>
          <div>
            <label className="block text-sm">Tanggal</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="p-2 border" />
          </div>
        </div>

        <table className="min-w-full mt-4 border">
          <thead><tr className="bg-gray-100"><th className="p-2">Nama</th><th className="p-2">Tanggal</th><th className="p-2">Status</th></tr></thead>
          <tbody>
            {filtered.length ? filtered.map(r => (
              <tr key={r.id} className="border-t"><td className="p-2">{r.name}</td><td className="p-2">{r.date}</td><td className="p-2">{r.status || '-'}</td></tr>
            )) : (
              <tr><td colSpan={3} className="p-4 text-center">Tidak ada data</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataRecap;
