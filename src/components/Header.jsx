export default function Header(){
    return (
        <header className="py-7.5 shadow-[0_4px_4px_2px_rgba(0,0,0,7%)] rounded-[11px]">
    <div className="container-xl">
      <div className="flex justify-between items-center">
        <div>
          <a href="index.html"><img src="../../public/site-logo.svg" alt="site-logo"/></a>
        </div>
        <div className="bg-light-orange rounded-[10px]">
          <nav>
            <ul className="flex">
              <li>
                <a href="#"
                  className="flex items-center gap-x-2 leading-7 px-[15px] py-1.5 rounded-[10px] transition-all duration-300 hover:bg-[#F6CA45]">
                  <span className="inline-block">
                    <img src="../../public/h-icon1.svg" alt="chat-icon"/>
                  </span>
                  <span className="inline-block font-semibold">agent - Q</span>
                </a>
              </li>
              <li>
                <a href="#"
                  className="flex items-center gap-x-2 leading-7 px-[15px] py-1.5 rounded-[10px] transition-all duration-300 hover:bg-[#F6CA45]">
                  <span className="inline-block">
                    <img src="../../public/h-icon2.svg" alt="map-icon"/>
                  </span>
                  <span className="inline-block font-semibold">מפת השקעות</span>
                </a>
              </li>
              <li>
                <a href="#"
                  className="flex items-center gap-x-2 leading-7 px-[15px] py-1.5 rounded-[10px] transition-all duration-300 hover:bg-[#F6CA45]">
                  <span className="inline-block">
                    <img src="../../public/h-icon3.svg" alt="book-icon"/>
                  </span>
                  <span className="inline-block font-semibold">למידה והעשרה</span>
                </a>
              </li>
              <li>
                <a href="#"
                  className="flex items-center gap-x-2 leading-7 px-[15px] py-1.5 rounded-[10px] transition-all duration-300 hover:bg-[#F6CA45]">
                  <span className="inline-block">
                    <img src="../../public/h-icon4.svg" alt="bookmark-icon"/>
                  </span>
                  <span className="inline-block font-semibold">בחן את עצמך</span>
                </a>
              </li>
              <li>
                <a href="#"
                  className="flex items-center gap-x-2 leading-7 px-[15px] py-1.5 rounded-[10px] transition-all duration-300 hover:bg-[#F6CA45]">
                  <span className="inline-block">
                    <img src="../../public/h-icon5.svg" alt="pages-icon"/>
                  </span>
                  <span className="inline-block font-semibold">ניתוח תקן 22</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex relative w-31.5 h-10 overflow-hidden rounded-[10px] cursor-pointer group">
          <div className="flex items-center bg-primary-orange w-full pr-2.5 transition-all duration-300">
            <img className="absolute right-[11px] transition-all duration-300 group-hover:opacity-0"
              src="../../public/asterisk.svg" alt="asterisk"/>
            <span
              className="text-[20px] leading-[-2%] transition-all duration-300 opacity-0 text-white group-hover:opacity-100">account</span>
          </div>
          <div
            className="absolute -left-px top-0 bottom-0 w-[88px] rounded-[10px] flex items-center justify-center after:transition-all after:duration-300 after:absolute after:content-[''] after:left-0 after:top-0 after:bottom-0 after:w-[88px] after:bg-light-orange group-hover:after:w-[30px] after:rounded-[10px]">
            <span
              className="text-[20px] leading-[-2%] text-secondary-orange transition-all duration-300 group-hover:opacity-0 relative z-2 font-bold">Hadar</span>
            <span
              className="py-1.5 pl-2 text-[20px] leading-[-2%] text-secondary-orange transition-all duration-300 opacity-0 group-hover:opacity-100 inline-block absolute left-0 z-2">H</span>
          </div>
        </div>
      </div>
    </div>
  </header>
    );
}