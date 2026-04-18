const Home = () => {
  return (
    <div className="ml-64 bg-[#002d5a] min-h-screen flex flex-col items-center justify-center text-white text-center p-10">
      <div>
        <img src="/favicon.png" alt="UMT Logo" />
      </div>
      <h1 className="text-7xl font-black mb-4 uppercase tracking-tighter">
        UMT | Pakistan's First.
      </h1>
      
      <div className="bg-[#f39200] px-4 py-2 mb-8">
        <h2 className="text-2xl font-bold uppercase">AI-Powered Education Experience</h2>
      </div>

      <p className="text-xl mb-10">Application submission for Spring 2026 admissions is now open.</p>

      {/* Degree Search Box */}
      <div className="w-full max-w-3xl border-2 border-white p-8 rounded-sm">
        <h3 className="text-2xl font-semibold mb-6 uppercase">Search our degrees and courses</h3>
        <div className="flex mb-6">
          <input 
            type="text" 
            placeholder="Enter Keyword..." 
            className="w-full p-4 text-black focus:outline-none"
          />
          <button className="bg-[#f39200] px-6 text-white text-2xl">
            <i className="fas fa-search"></i>
          </button>
        </div>
        <div className="flex gap-2 flex-wrap justify-center">
          {['Undergraduate', 'Graduate', 'Doctorate', 'Certificate Courses'].map(type => (
            <button key={type} className="border border-white px-4 py-1 text-xs hover:bg-white hover:text-[#002d5a]">
              {type} ▸
            </button>
          ))}
          <button className="bg-[#f39200] px-4 py-1 text-xs font-bold">How to apply ▸</button>
        </div>
      </div>
    </div>
  );
};

export default Home;