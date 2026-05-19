function App() {
  return(
    <div className="font-sans">
    {/*    Navbar */}
    <nav className="bg-gray-900 text-white px-10 py-4 flex justify-between items-center sticky top-0 z-10">
    <h1 className="text-xl font-bold text-blue-400">Nazarova</h1>
    <ul className="hidden md:flex gap-6 list-none">
    <li className="cursor-pointer hover:text-blue-400">About</li>
    <li className="cursor-pointer hover:text-blue-400">Skills</li>
    <li className="cursor-pointer hover:text-blue-400">Projects</li>
    <li className="cursor-pointer hover:text-blue-400">Contact</li>
    </ul>
    </nav>

    {/* Hero */}
    <section className="bg-gray-800 text-white text-center py-20">
    <h1 className="text--5xl font-bold mb-4 ">Hi, I'm Nazarova</h1>
    <p className="text-xl text-gray-300">Frontend Developer|React</p>
    <button className="mt-8 bg-blue-500 px-6 py-3 rounded-full text-white font-semibold">
    Hire me
    </button>
    </section>

{/* About */}
<section className="py-2 text-center bg-white">
  <h2 className="text-3xl font-bold mb-6 "> About Me</h2>
  <p className="text-gray-600 max-w-xl mx-auto text-lg">
    Hi, I'm a passionate Frontend Developer specializing in React.
    I love building beautiful and responsive web applications.
    Currently open for freelance projects on Fiverr!
  </p>
</section>

    {/*Skills*/}
    <section className="py-20 text-center bg-white">
    <h2 className="text-3xl font-bold mb-10">Skills</h2>
    <div className="flex justify-center gap-6 flex-wrap">
    {["React", "JavaScript", "HTML", "CSS", "TailWind", "Git"].map(skill=> (
      <span key={skill} className="bg-blue-100 text-blue-700 px-6 py-3 rounded-full font-semibold">
      {skill}
      </span>
    ))}
    </div>
    </section>

    {/* Projects */}
    <section className="py-2 text-center bg-gray-100">
    <h2 className="text-3xl font--bold mb-10"> Projects</h2>
    <div className="bg-white p-6 rounded-xl shadow-md w-64">
    <h3 className="text-xl font-bold mb-2" Mini You Tube></h3>
    <p className="text-gray-500 mb-4">React app with video listing</p>
    <a href="#" className="text-gray-500 font-semibold"> View Projects </a>
    </div>
    </section>


    {/* Contact */}
    <section className="py-20 text-center bg-gray-900 text-white">
    <h2 className="text-3xl font-bold mb-6"> Contact Me</h2>
    <p className="text-gray-300 mb-2"> Setoran231@gmail.com</p>
    <p className="text-gray-300" >github.com/nazarova</p>
    </section>
    </div>
  )
}
export default App