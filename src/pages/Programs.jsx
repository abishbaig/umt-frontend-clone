import {Link} from 'react-router-dom';
import { programs } from '../utils/data';

const Programs = () => {
  return (
    <div className="ml-64 p-10 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-[#002d5a] border-b-4 border-[#f39200] inline-block mb-10">
        Programs Offered
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {programs.map((prog) => (
          <div key={prog.id} className="bg-white p-6 shadow-xl border-t-8 border-[#002d5a] hover:scale-105 transition-transform">
            <h2 className="text-xl font-bold mb-4 h-12">{prog.name}</h2>
            <Link 
              to={`/program/${prog.id}`} 
              className="bg-[#f39200] text-white px-4 py-2 rounded text-sm font-bold inline-block"
            >
              Program Details ▸
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;