// src/components/InputForm.jsx

import React, { useState } from 'react';

const InputForm = ({ onRunComparison }) => {
  const [input, setInput] = useState({
    cpu: 2,
    ram: 4,
    storage: 100,
  });

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRunComparison(input);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 mb-6">
      <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
        <div className="flex-1">
          <label htmlFor="cpu" className="block text-sm font-medium text-gray-700">
            Number of CPUs
          </label>
          <input
            type="number"
            id="cpu"
            name="cpu"
            value={input.cpu}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>

        <div className="flex-1">
          <label htmlFor="ram" className="block text-sm font-medium text-gray-700">
            Amount of RAM (GB)
          </label>
          <input
            type="number"
            id="ram"
            name="ram"
            value={input.ram}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>

        <div className="flex-1">
          <label htmlFor="storage" className="block text-sm font-medium text-gray-700">
            Storage (GB)
          </label>
          <input
            type="number"
            id="storage"
            name="storage"
            value={input.storage}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
      >
        Run Comparison
      </button>
    </form>
  );
};

export default InputForm;