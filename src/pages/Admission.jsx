import { admissionInfo } from '../utils/data';

const Admission = () => {
  return (
    <div className="ml-64 p-10 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-[#002d5a] border-b-4 border-[#f39200] inline-block mb-10">
        Admission Information
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Admission Criteria */}
        <div className="bg-white p-8 shadow-lg rounded-sm border-l-8 border-[#002d5a]">
          <h2 className="text-2xl font-bold text-[#002d5a] mb-4">Admission Criteria</h2>
          <ul className="space-y-3">
            {admissionInfo.criteria.map((item, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="text-[#f39200] mr-2">▸</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Important Dates Table */}
        <div className="bg-white p-8 shadow-lg rounded-sm border-l-8 border-[#f39200]">
          <h2 className="text-2xl font-bold text-[#002d5a] mb-4">Important Dates</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border">Event</th>
                <th className="p-3 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {admissionInfo.importantDates.map((dateObj, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-3 border text-gray-700">{dateObj.event}</td>
                  <td className="p-3 border font-semibold text-[#002d5a]">{dateObj.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Admission Process - Full Width */}
        <div className="lg:col-span-2 bg-[#002d5a] p-8 shadow-lg rounded-sm text-white">
          <h2 className="text-2xl font-bold mb-6 text-[#f39200]">Admission Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {admissionInfo.process.map((step, index) => (
              <div key={index} className="relative p-4 border border-blue-400 rounded bg-[#003d7a]">
                <div className="absolute -top-3 left-4 bg-[#f39200] px-2 py-0.5 text-xs font-bold rounded">
                  STEP {index + 1}
                </div>
                <p className="text-sm mt-2">{step.split(': ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admission;