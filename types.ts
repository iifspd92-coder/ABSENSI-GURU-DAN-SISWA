export enum UserType {
  Teacher = 'Teacher',
  Student = 'Student',
}

export interface Person {
  id: string;
  name: string;
}

export interface Teacher extends Person {
  position?: string;
}

export interface Student extends Person {
  nis?: string;
  className?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  name: string;
  date: string; // yyyy-mm-dd
  checkInTime?: string;
  checkOutTime?: string;
  status?: 'Hadir' | 'Tidak Hadir' | string;
  position?: string;
  nis?: string;
  className?: string;
}
