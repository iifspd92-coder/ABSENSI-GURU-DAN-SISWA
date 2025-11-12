import React from 'react';
import { Teacher, Student, AttendanceRecord } from '../types';

interface Props {
  teachers: Teacher[];
  students: Student[];
  setTeacherAttendance: (a: AttendanceRecord[]) => void;
  setStudentAttendance: (a: AttendanceRecord[]) => void;
}

const ManualAttendance: React.FC<Props> = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Absensi Manual</h2>
      <div className="bg-white p-4 rounded shadow">
        <p>Form absensi manual - (skeleton)</p>
      </div>
    </div>
  );
};

export default ManualAttendance;
