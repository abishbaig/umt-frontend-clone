import { Link } from 'react-router-dom';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Admission', path: '/admission' },
  ];

  return (
    <nav className="w-64 bg-[#002d5a] min-h-screen text-white flex flex-col p-6 fixed">
      <div className="mb-10">
        <h1 className="text-4xl font-bold italic">UMT</h1>
        <p className="text-xs leading-tight">University of Management and Technology</p>
      </div>
      
      <button className="bg-[#f39200] text-white py-2 px-4 rounded font-bold mb-8 text-sm uppercase">
        Explore UMT in Metaverse
      </button>

      <ul className="space-y-4">
        {navLinks.map((link) => (
          <li key={link.name} className="border-b border-blue-800 pb-2">
            <Link to={link.path} className="hover:text-[#f39200] block text-sm font-medium">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;