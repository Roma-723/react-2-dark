import React, { useState, useContext } from "react";
import logo from "../../images/logo.png";
import { Link, Outlet } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";

const Layout = () => {
  const [menu, setMenu] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={
        theme === "dark"
          ? "max-w-8xl m-auto bg-gray-900 text-white transition duration-300"
          : "max-w-8xl m-auto bg-white text-black transition duration-300"
      }
    >
      <header>
        <nav className="bg-[#A98C64] w-full h-12 flex items-center justify-center gap-6 text-white text-[13px] md:text-[16px]">
          <p className="cursor-pointer">Скидка 20% на первый заказ</p>
          <p className="cursor-pointer hover:text-amber-200">Заказать</p>
        </nav>

        <div className={theme === "dark" ? "w-full bg-gray-800" : "w-full bg-[#F5F3F0]"}>
          <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">

            <Link to="/">
              <img src={logo} className="w-28 md:w-auto cursor-pointer" alt="Logo" />
            </Link>

            <ul className={theme === "dark" ? "hidden md:flex gap-8 text-white" : "hidden md:flex gap-8 text-gray-700"}>
              <Link to="/"><li>Подбор рациона</li></Link>
              <li>Программы питания</li>
              <Link to="contact"><li>О нас</li></Link>
              <li>Доставка</li>
              <li>Акции</li>
              <li>FAQ</li>
              <li>Отзывы</li>
            </ul>

            <div className="hidden md:flex items-center gap-4">

              <div className="text-right">
                <p className="text-lg font-semibold">+7 988 500-1-700</p>
                <p className="text-xs text-gray-500">с 09:00 до 21:00</p>
              </div>

              <button
                onClick={toggleTheme}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition
                ${theme === "dark" ? "bg-gray-600" : "bg-gray-300"}`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full shadow-md transform transition
                  ${theme === "dark" ? "translate-x-6" : ""}`}
                />
              </button>

            </div>

            <button
              className="md:hidden text-3xl"
              onClick={() => setMenu(!menu)}
            >
              ☰
            </button>

          </div>

          {menu && (
            <div className={theme === "dark" ? "md:hidden bg-gray-800 px-6 pb-6 text-white" : "md:hidden bg-white px-6 pb-6 text-gray-700"}>
              <ul className="flex flex-col gap-4">
                <Link to="/"><li>Подбор рациона</li></Link>
                <li>Программы питания</li>
                <Link to="contact"><li>О нас</li></Link>
                <li>Доставка</li>
                <li>Акции</li>
                <li>FAQ</li>
                <li>Отзывы</li>
              </ul>

              <div className="mt-4 text-center">
                <p className="text-lg font-semibold">+7 988 500-1-700</p>
                <p className="text-xs text-gray-500">с 09:00 до 21:00</p>
              </div>
            </div>
          )}
        </div>
      </header>

      <Outlet />

      <footer className={`${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#F3EFEA]"} px-4 py-12`}>

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

            <div>

              <p className="text-lg font-semibold">
                +7 988 500-1-700
              </p>

              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"} text-sm`}>
                Ежедневно с 09:00 до 21:00
              </p>

            </div>


            <div>

              <p className="text-lg font-semibold">
                hello@pora-poest.com
              </p>

            </div>


            <div className="flex gap-4">

              <div className="w-12 h-12 bg-[#4E8C73] rounded-full flex items-center justify-center text-white">

                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17" cy="7" r="1" />
                </svg>

              </div>

              <div className="w-12 h-12 bg-[#4E8C73] rounded-full"></div>

              <div className="w-12 h-12 bg-[#4E8C73] rounded-full"></div>

            </div>

          </div>



          <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"} mt-8 max-w-3xl text-sm`}>
            ООО «ПораПоесть», г. Краснодар, ул. Кубанская Набережная улица, дом 5, офис 4
          </p>


          <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"} mt-4 text-sm`}>
            © 2021 ПораПоесть — сервис доставки прогрессивного питания.
          </p>


          <div className="flex flex-wrap gap-4 mt-6">

            <div className="bg-gray-800 text-white px-4 py-2 rounded">
              VISA
            </div>

            <div className="bg-gray-800 text-white px-4 py-2 rounded">
              MasterCard
            </div>

            <div className="bg-gray-800 text-white px-4 py-2 rounded">
              МИР
            </div>

            <div className="bg-gray-800 text-white px-4 py-2 rounded">
              Apple Pay
            </div>

            <div className="bg-gray-800 text-white px-4 py-2 rounded">
              G Pay
            </div>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default Layout;