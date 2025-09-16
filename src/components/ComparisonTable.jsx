import React from 'react';

const ComparisonTable = ({ data }) => {
  // Find the lowest cost to highlight the winner
  const lowestCost = Math.min(...data.map(item => item.cost));

  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-100 border-b-2 border-gray-200">
          <th className="py-4 px-6 font-semibold text-gray-600">Provider</th>
          <th className="py-4 px-6 font-semibold text-gray-600">Estimated Cost</th>
          <th className="py-4 px-6 font-semibold text-gray-600">Details</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index} className={`border-b border-gray-200 transition-all duration-200 ${item.cost === lowestCost ? 'bg-green-100' : 'hover:bg-gray-50'}`}>
            <td className="py-4 px-6 font-bold text-gray-800">
              {item.provider}
              {item.cost === lowestCost && (
                <span className="ml-2 text-xs font-semibold px-2 py-1 bg-green-500 text-white rounded-full">Best Value!</span>
              )}
            </td>
            <td className="py-4 px-6 text-gray-700 text-xl font-bold">${item.cost.toFixed(2)}</td>
            <td className="py-4 px-6 text-gray-500">{item.details}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ComparisonTable;