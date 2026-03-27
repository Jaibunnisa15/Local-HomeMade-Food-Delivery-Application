import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorBox = ({ message }) => (
  <div className="flex items-center gap-3 bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-700 px-5 py-4 rounded-xl shadow-sm animate-fade-in w-full max-w-2xl mx-auto my-4">
    <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
    <span className="font-medium text-sm">{message}</span>
  </div>
);

export default ErrorBox;
