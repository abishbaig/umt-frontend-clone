import { faculty } from '../utils/data';

const Faculty = () => (
  <div className="mx-auto p-8 ml-64 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-center mb-10">Our Faculty</h1>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {faculty.map(member => (
        <div key={member.id} className="text-center p-4 bg-white rounded-xl shadow-lg">
          <img src={member.image} alt={member.name} className="w-32 h-32 mx-auto rounded-full mb-4 object-cover" />
          <h2 className="font-bold text-xl">{member.name}</h2>
          <p className="text-blue-600">{member.designation}</p>
          <p className="text-sm text-gray-500 mt-2">Expertise: {member.expertise}</p>
        </div>
      ))}
    </div>
  </div>
);
export default Faculty;