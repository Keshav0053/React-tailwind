import React from "react";

function Content() {
  const [mode, setMode] = React.useState("Dark");
  return (
    <div className={`flex flex-row h-screen justify-center items-center 
    ${mode==='dark'?'bg-gray-800 text-white':'bg-white text-black'}`}>
      <h2 className={`text-3xl font-bold mb-4 ${mode==='dark'?'text-white':'text-black'}`}>Welcome to My Website</h2>
      <p className={`text-lg ${mode==='dark' ?'text-white':'text-black'}`}>
        This is the content section. You can add information about your project,
        services, or anything else here. Tailwind CSS makes it easy to style and
        keep everything responsive.
      </p>
      <p className={`mt-4 text-gray-600 ${mode==='dark'?'text-white':'text-black'}`}>
        Explore the navigation bar above to visit different pages like Home and About.
      </p>
      <button onClick={() => setMode(mode==='dark'?'light':'dark')} className={`bg-black-500 text-white px-4 py-2 rounded ${mode==='dark'?'bg-gray-800':'bg-white'}`}>
        Toggle Mode
      </button>
    </div>
  );
}

export default Content;
