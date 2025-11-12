import React from 'react';
import { Teacher, Student, AttendanceRecord } from '../types';

interface Props {
  teachers: Teacher[];
  students: Student[];
  setTeacherAttendance: (a: AttendanceRecord[]) => void;
  setStudentAttendance: (a: AttendanceRecord[]) => void;
}

const CameraAttendance: React.FC<Props> = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Absensi (Camera)</h2>
      <div className="bg-white p-4 rounded shadow">
        <p>Fitur kamera belum diimplementasikan dalam versi ini. Ini hanya skeleton agar proyek jalan.</p>
      </div>
    </div>
  );
};

export default CameraAttendance;
