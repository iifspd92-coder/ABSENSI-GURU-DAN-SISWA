import React from 'react';

const LoginScreen: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Masuk</h2>
        <button onClick={onLogin} className="px-4 py-2 bg-indigo-600 text-white rounded">Login</button>
      </div>
    </div>
  );
};

export default LoginScreen;
