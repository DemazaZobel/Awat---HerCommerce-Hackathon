export function  Navbar() {
    return(
        <nav className="fixed lg:w-200 bg-white z-50 -mt-28 md:ml-44 h-24 rounded-full ">
            <div className="w-280 p-2 m-4 flex justify-center gap-18 items-center h-16 rounded-4xl bg-white border border-[#E3A857] border-4 ">
                <a href="#home" className="text-[#0F545C] hover:text-orange-500 transition">Home</a>
                <a href="#about" className="text-[#0F545C] hover:text-orange-500 transition">About</a>
                <a href="#contact" className="text-[#0F545C] hover:text-orange-500 transition">Contact</a>
          </div>
  </nav>
    );
}