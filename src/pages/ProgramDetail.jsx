import { useParams } from 'react-router-dom';
import { programs } from '../utils/data';

const ProgramDetail = () => {
    // Get program ID from URL params
    // userParams hook used to get the id from the URL, which is defined in App.jsx as /program/:id. This allows us to dynamically fetch the program details based on the ID provided in the URL.
    const { id } = useParams(); 
    // Find the program details based on ID
    const program = programs.find(p => p.id === id);

    if (!program) return <p className="p-8">Program not found.</p>;

    return (
        <div className="mx-auto p-8 shadow-lg bg-white rounded-xl ml-64">
            <h1 className="text-4xl font-bold text-blue-900 mb-4">{program.name}</h1>
            <p><strong>Duration:</strong> {program.duration}</p>
            <p><strong>Eligibility:</strong> {program.eligibility}</p>
            <h3 className="mt-4 font-bold text-lg">Key Subjects:</h3>
            <ul className="list-disc ml-6">
                {program.subjects.map((s, idx) => <li key={idx}>{s}</li>)}
            </ul>
        </div>
    );
};
export default ProgramDetail;