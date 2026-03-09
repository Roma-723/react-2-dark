import React, { useContext } from "react";

import img18 from "../../images/img18.png";
import img19 from "../../images/img19.png";
import img20 from "../../images/img20.png";
import img21 from "../../images/img21.png";
import img22 from "../../images/img22.png";
import img23 from "../../images/img23.png";
import img24 from "../../images/img24.png";
import img5 from "../../images/img5.png";
import img6 from "../../images/img6.png";
import img7 from "../../images/img7.png";
import img8 from "../../images/img8.png";
import img4 from "../../images/img4.png";

import img9 from "../../images/img9.png";
import img10 from "../../images/img10.png";
import img11 from "../../images/img11.png";
import img12 from "../../images/img12.png";
import img13 from "../../images/img13.png";
import img14 from "../../images/img14.png";
import img16 from "../../images/img16.png";
import img17 from "../../images/img17.png";
import { ThemeContext } from "../../context/ThemeContext";

const Contact = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`py-20 px-4 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">

        <div className="max-w-xl text-center lg:text-left">

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Прогрессивное питание <br /> на каждый день
          </h1>

          <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-500"} mt-6`}>
            Сбалансированный рацион в современном формате — Супер-боул
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">

            <button className="bg-[#4E8C73] text-white px-6 py-3 rounded-full">
              Подобрать питание
            </button>

            <button className="border border-[#4E8C73] text-[#4E8C73] px-6 py-3 rounded-full">
              Получить консультацию
            </button>

          </div>

        </div>

        <div className="relative">

          <div className={`absolute -bottom-6 -left-10 w-48 h-48 rounded-full 
    ${theme === "dark" ? "bg-gray-700" : "bg-[#E3DCC3]"}`}></div>

          <div className={`absolute -top-6 -right-6 w-16 h-16 rounded-full 
    ${theme === "dark" ? "bg-gray-600" : "bg-[#7DA38E]"}`}></div>

          <img
            className="relative w-full max-w-md"
            src={img18}
            alt=""
          />

        </div>

      </div>
      <div className="flex justify-center gap-3 mt-10">

        <div className={`w-3 h-3 rounded-full 
  ${theme === "dark" ? "bg-gray-600" : "bg-[#D8D3B5]"}`}></div>

        <div className="w-6 h-3 bg-[#4E8C73] rounded-full"></div>

        <div className={`w-3 h-3 rounded-full 
  ${theme === "dark" ? "bg-gray-600" : "bg-[#D8D3B5]"}`}></div>

      </div>


      <div className="px-4 py-10">

        <div className={`max-w-7xl mx-auto rounded-3xl p-8
  ${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#D8D1B2]"}`}>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Подберите рацион для своих целей
          </h2>

          <div className="flex flex-wrap gap-4 items-center">

            <div className={`flex rounded-full overflow-hidden
      ${theme === "dark" ? "bg-gray-700" : "bg-white"}`}>

              <button className={`${theme === "dark" ? "bg-gray-600 text-white" : "bg-[#E8E4D2]"} px-4 py-2`}>
                Ж
              </button>

              <button className="px-4 py-2">
                М
              </button>

            </div>

            <input
              className={`px-5 py-3 rounded-full outline-none
        ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш вес"
            />

            <input
              className={`px-5 py-3 rounded-full outline-none
        ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш рост"
            />

            <input
              className={`px-5 py-3 rounded-full outline-none
        ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш возраст"
            />

            <select
              className={`px-5 py-3 rounded-full outline-none
        ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}>
              <option>Активность</option>
            </select>

            <select
              className={`px-5 py-3 rounded-full outline-none
        ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}>
              <option>Выберите цель</option>
            </select>

            <button className="bg-[#4E8C73] text-white px-6 py-3 rounded-full">
              Рассчитать рацион
            </button>

          </div>

        </div>

      </div>
      <div className="px-4 py-20">

        <div className={`max-w-7xl mx-auto rounded-3xl p-10 
  ${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#F5F1EC]"}`}>

          <div className="flex justify-between items-center flex-wrap gap-4">

            <h2 className="text-3xl md:text-4xl font-bold">
              Программа питания
            </h2>

            <p className="text-[#4E8C73] flex items-center gap-2">
              🍽 Каждый день новое меню
            </p>

          </div>

          <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} mt-6`}>
            Калорийность
          </p>

          <p className="text-sm text-[#9A7E63] mt-2">
            Норма калорий позволяет достигать цели. Как рассчитать? На сайте есть калькулятор
          </p>

          <div className="flex flex-wrap gap-4 mt-6">

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="text-xl font-semibold">900 ккал</p>
              <p className="text-sm text-gray-500">3 блюда</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center 
${theme === "dark" ? "bg-gray-700 text-white" : "bg-[#D8C4A9] text-black"}`}>
              <p className="text-xl font-semibold">1250 ккал</p>
              <p className="text-sm text-gray-500">4 блюда</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="text-xl font-semibold">1600 ккал</p>
              <p className="text-sm text-gray-500">5 блюд</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="text-xl font-semibold">2050 ккал</p>
              <p className="text-sm text-gray-500">6 блюд</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="text-xl font-semibold text-center">
                индивидуально <br /> подобрать
              </p>
            </div>

          </div>

          <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} mt-10`}>
            Продолжительность
          </p>

          <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="font-semibold">Пробные 2 дня</p>
              <p className="text-sm text-gray-500">за 2 900 ₽</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="font-semibold">1 неделя</p>
              <p className="text-sm text-gray-500">1700 ₽ в день</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center 
${theme === "dark" ? "bg-gray-700 text-white" : "bg-[#D8C4A9] text-black"}`}>
              <p className="font-semibold">2 недели</p>
              <p className="text-sm text-gray-500">1600 ₽ в день</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="font-semibold">3 недели</p>
              <p className="text-sm text-gray-500">1520 ₽ в день</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center
      ${theme === "dark" ? "border border-gray-600" : "border"}`}>
              <p className="font-semibold">4 недели</p>
              <p className="text-sm text-gray-500">1450 ₽ в день</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-10 flex-wrap">
            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} text-sm`}>
              Выберите, сколько дней в неделю вы хотите питаться
            </p>
            <div className="flex gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center 
${theme === "dark" ? "bg-gray-700 text-white" : "bg-gray-200 text-black"}`}>
                5
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center
        ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                6
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center
        ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                7
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="px-4 py-20">

          <div className="max-w-7xl mx-auto">

            <div className="flex justify-between items-center flex-wrap gap-4">

              <h2 className="text-2xl md:text-3xl font-bold">
                Пример недельного рациона
              </h2>

              <p className="text-[#4E8C73]">
                🥗 Что мы готовили на прошлой неделе
              </p>

            </div>

            <p className={`text-sm mt-3 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
              6 блюд. Калорийность — 1235 ккал. Белки — 103 г; жиры — 37 г; углеводы — 120 г
            </p>


            <div className="flex flex-wrap gap-3 mt-6">

              <button className={`px-6 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                понедельник
              </button>

              <button className={`px-6 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                вторник
              </button>

              <button className={`px-6 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                четверг
              </button>

              <button className="px-6 py-2 bg-gray-900 rounded-full">
                пятница
              </button>

              <button className={`px-6 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                суббота
              </button>

              <button className={`px-6 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
                воскресенье
              </button>

            </div>



            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">

              <div className="text-center">

                <img
                  className="w-48 h-48 rounded-full object-cover mx-auto shadow"
                  src={img5}
                  alt=""
                />

                <p className={`text-sm mt-4 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
                  Завтрак — 300 г
                </p>

                <p className="font-semibold mt-2">
                  Геркулес с зелёным яблоком и семенами льна
                </p>

              </div>


              <div className="text-center">
                <img
                  className="w-48 h-48 rounded-full object-cover mx-auto shadow"
                  src={img6}
                  alt=""
                />
                <p className={`text-sm mt-4 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
                  Ланч — 160 г
                </p>
                <p className="font-semibold mt-2">
                  Дольки яблок в клюквенном маринаде
                </p>
              </div>
              <div className="text-center">
                <img
                  className="w-48 h-48 rounded-full object-cover mx-auto shadow"
                  src={img7}
                  alt=""
                />

                <p className={`text-sm mt-4 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
                  Обед — 275 г
                </p>
                <p className="font-semibold mt-2">
                  Рагу из морепродуктов
                </p>
              </div>
              <div className="text-center">

                <img
                  className="w-48 h-48 rounded-full object-cover mx-auto shadow"
                  src={img8}
                  alt=""
                />

                <p className={`text-sm mt-4 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
                  Ужин — 415 г
                </p>

                <p className="font-semibold mt-2">
                  Гречневая каша с куриным филе
                </p>

              </div>

            </div>



            <div className={`max-w-7xl mt-16 py-10 m-auto px-6 rounded-2xl
    ${theme === "dark" ? "bg-[#5f7560]" : "bg-[#A2BE95]"}`}>

              <div className="flex flex-col md:flex-row items-center gap-6 text-white">

                <div className="text-center md:text-left">

                  <p className={`${theme === "dark" ? "bg-[#2f4f45]" : "bg-[#4D8F76]"} px-6 py-3 rounded-full w-fit`}>
                    Заказать 10 дней питания за 16 000 ₽
                  </p>

                  <p className="mt-2 text-sm md:ml-12">
                    1 250 ккал за 1 600 ₽ в день
                  </p>

                </div>

                <img src={img4} className="w-16 md:ml-100" alt="" />

                <div className="max-w-md text-center md:text-left">

                  <h3 className="font-black text-xl">
                    Будем доставлять наборы каждый день.
                  </h3>

                  <p className="text-sm mt-2 opacity-80">
                    Доставка осуществляется каждый день с 06:00 до 12:00.
                    Выбор интервала — 2 часа.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-20">

        <p className="text-3xl md:text-4xl text-center md:text-left font-bold">
          О нашем сервисе
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img9} alt="" />

            <p className="text-xl font-bold mt-5">
              Мы используем деликатные технологии приготовления блюд
            </p>

            <p className="mt-4">
              Сухой гриль без прямого контакта продукта с жарочной поверхностью, запекание, су-вид
            </p>

          </div>



          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img10} alt="" />

            <p className="text-xl font-bold mt-5">
              Меню из 90 блюд на две недели без повтора
            </p>

            <p className="mt-4">
              Сбалансированные блюда, содержащие в себе все необходимые элементы за счёт большого количества компонентов
            </p>

          </div>



          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img11} alt="" />

            <p className="text-xl font-bold mt-5">
              Здоровые рецепты
            </p>

            <p className="mt-4">
              Без молочки, белой муки, сахара, консервантов, усилителей вкуса и глубокой прожарки
            </p>

          </div>



          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img12} alt="" />

            <p className="text-xl font-bold mt-5">
              Гарантия возврата
            </p>

            <p className="mt-4">
              100%-ная гарантия возврата денежных средств за предоплаченные дни
            </p>

          </div>



          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img13} alt="" />

            <p className="text-xl font-bold mt-5">
              Контроль температуры
            </p>

            <p className="mt-4">
              Все курьеры оснащены сумками-холодильниками
            </p>

          </div>



          <div className={`text-center md:text-left p-6 rounded-2xl shadow 
    ${theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-white"}`}>

            <img className="w-16 mx-auto md:mx-0" src={img14} alt="" />

            <p className="text-xl font-bold mt-5">
              Забота о природе
            </p>

            <p className="mt-4">
              Все блюда доставляем в экоупаковке из крафтового картона
            </p>

          </div>

        </div>

      </div>
      <section className={`px-4 py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">

          <div className="max-w-xl">

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}>
              Доставка правильного питания «Пора поесть» — это специально разработанные программы здорового, раздельного и, несомненно, вкусного питания.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-[#4D8F76] mt-6 leading-snug">
              Уникальность проекта заключается в объединении медицинских знаний и современных методов приготовления пищи.
            </h2>

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} mt-6`}>
              Программы питания разработаны шеф-поваром нашей компании совместно с диетологами.
              А это предполагает, что организм регулярно будет получать в необходимом количестве
              и оптимальных соотношениях многие питательные вещества — белки, жиры, воду,
              минеральные вещества и витамины, а наш шеф-повар позаботится о вкусовых качествах наших блюд.
            </p>

          </div>


          <div className="grid grid-cols-2 gap-6">

            <img
              src={img19}
              className="rounded-2xl w-full h-40 object-cover"
              alt=""
            />

            <img
              src={img20}
              className="rounded-2xl w-full h-60 object-cover"
              alt=""
            />

            <img
              src={img21}
              className="rounded-2xl w-full h-60 object-cover"
              alt=""
            />

            <img
              src={img22}
              className="rounded-2xl w-full h-40 object-cover"
              alt=""
            />

          </div>

        </div>

      </section>
      <div className={`py-16 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F4EDDE]"}`}>

        <div className="max-w-7xl mx-auto px-4">

          <p className="text-3xl md:text-4xl font-bold text-center md:text-left">
            Карта доставки
          </p>

          <p className={`${theme === "dark" ? "text-gray-300" : "text-[#493E3E]"} mt-4 max-w-xl text-center md:text-left`}>
            Доставка осуществляется каждый день с 06:00 до 12:00.
            Выбор интервала — 2 часа.
          </p>

          <div className="flex flex-col lg:flex-row gap-10 mt-10 items-center">

            <img
              className="w-full lg:w-2/3 rounded-2xl shadow"
              src={img16}
              alt=""
            />

            <div className="flex flex-col gap-5 w-full lg:w-1/3">

              <button className={`border-2 border-green-500 text-green-600 py-3 rounded-full 
        ${theme === "dark" ? "bg-gray-800" : ""}`}>
                По городу бесплатно
              </button>

              <button className={`border-2 border-blue-500 text-blue-600 py-3 rounded-full 
        ${theme === "dark" ? "bg-gray-800" : ""}`}>
                Пригород 25 км — 100 ₽
              </button>

              <button className={`border-2 border-yellow-500 text-yellow-600 py-3 rounded-full 
        ${theme === "dark" ? "bg-gray-800" : ""}`}>
                Пригород 35 км — 300 ₽
              </button>

              <button className={`border-2 border-red-500 text-red-600 py-3 rounded-full 
        ${theme === "dark" ? "bg-gray-800" : ""}`}>
                Пригород 50 км — 500 ₽
              </button>

              <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} text-sm mt-4`}>
                Уточните стоимость и время доставки
              </p>

              <p className="font-bold text-lg">
                +7 988 500-1-700
              </p>

              <p className={`${theme === "dark" ? "text-gray-400" : "text-[#756D6D]"}`}>
                c 09:00 до 21:00
              </p>

              <button className="bg-[#4D8F76] text-white py-3 rounded-full">
                Перезвоните мне
              </button>

            </div>

          </div>

        </div>

      </div>
      <section className={`px-4 py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Акции
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#E3979B] rounded-3xl p-8 flex items-center justify-between">
              <div className="text-white max-w-xs">
                <h3 className="text-xl font-bold">
                  Наименование акции
                </h3>
                <p className="mt-3 opacity-80">
                  Краткое описание акции
                </p>
                <button className="mt-6 border border-white px-6 py-2 rounded-full">
                  Подробнее
                </button>
              </div>
              <div className="w-40 h-40 rounded-full bg-white/30"></div>
            </div>
            <div className="bg-[#8E8F97] rounded-3xl p-8 flex items-center justify-between">

              <div className="text-white max-w-xs">

                <h3 className="text-xl font-bold">
                  Наименование акции
                </h3>

                <p className="mt-3 opacity-80">
                  Краткое описание акции
                </p>

                <button className="mt-6 border border-white px-6 py-2 rounded-full">
                  Подробнее
                </button>

              </div>

              <div className="w-40 h-40 rounded-full bg-white/30"></div>

            </div>

          </div>

        </div>

      </section>
      <div className={`py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F3EFEA]"}`}>

        <div className="max-w-5xl mx-auto px-4">

          <p className="text-3xl md:text-4xl font-bold mb-8">
            Частые вопросы
          </p>

          <div className="flex flex-wrap gap-3 mb-10">

            <button className={`px-5 py-2 rounded-full 
      ${theme === "dark" ? "border border-gray-500" : "border"}`}>
              Продукты
            </button>

            <button className={`px-5 py-2 rounded-full 
      ${theme === "dark" ? "border border-gray-500" : "border"}`}>
              Программы
            </button>

            <button className="px-5 py-2 rounded-full bg-[#D6C7B2]">
              Оплата и доставка
            </button>

            <button className={`px-5 py-2 rounded-full 
      ${theme === "dark" ? "border border-gray-500" : "border"}`}>
              Хранение
            </button>

          </div>



          <div className="space-y-4">

            <div className={`rounded-2xl p-5 flex justify-between items-center transition ${theme === "dark"
              ? "bg-gray-900 hover:bg-gray-700"
              : "bg-white hover:bg-gray-50"}`}>

              <p className="font-semibold">
                Как я могу оплатить заказ?
              </p>

              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>

            </div>



            <div className={`${theme === "dark" ? "bg-gray-900" : "bg-white"} rounded-2xl p-5`}>

              <div className="flex justify-between items-center">

                <p className="font-semibold">
                  Могу ли я изменить адрес и время доставки?
                </p>

                <svg className="w-5 h-5 text-gray-500 rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>

              </div>

              <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} mt-4 text-sm`}>
                Каждый вечер, в день доставки, с вами связывается курьер.
              </p>

            </div>



            <div className={`rounded-2xl p-5 flex justify-between items-center transition
      ${theme === "dark"
                ? "bg-gray-900 hover:bg-gray-700"
                : "bg-white hover:bg-gray-50"}`}>

              <p className="font-semibold">
                Могу ли я перенести день доставки?
              </p>

              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>

            </div>



            <div className={`rounded-2xl p-5 flex justify-between items-center transition
      ${theme === "dark"
                ? "bg-gray-900 hover:bg-gray-700"
                : "bg-white hover:bg-gray-50"}`}>

              <p className="font-semibold">
                Могу ли я приостановить доставку, на какой срок?
              </p>

              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>

            </div>

          </div>

        </div>

      </div>
      <div className={`py-20 px-4 ${theme === "dark" ? "bg-gray-800 text-white" : ""}`}>

        <div className="max-w-7xl mx-auto bg-[#9BB48F] rounded-3xl flex flex-col lg:flex-row items-center justify-between p-10 gap-10">
          <div className="text-white max-w-xl">
            <p className="text-3xl md:text-4xl font-bold">
              Бесплатная консультация диетолога
            </p>
            <div className="flex flex-col md:flex-row gap-4 mt-8">
              <input
                className={`px-6 py-3 rounded-full w-full md:w-auto
          ${theme === "dark"
                    ? "bg-gray-800 text-white placeholder-gray-400"
                    : "bg-white text-black"}`}
                placeholder="Ваше имя"
              />
              <input
                className={`px-6 py-3 rounded-full w-full md:w-auto
          ${theme === "dark"
                    ? "bg-gray-800 text-white placeholder-gray-400"
                    : "bg-white text-black"}`}
                placeholder="Телефон"
              />
            </div>
            <button className="bg-[#4E8C73] px-8 py-3 rounded-full mt-6">
              Отправить заявку
            </button>
            <div className="flex items-center gap-3 mt-6">

              <div className={`w-10 h-10 rounded-full flex items-center justify-center
        ${theme === "dark" ? "border border-gray-400" : "border"}`}>

                <svg className="w-5 h-5" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16a4 4 0 100-8 4 4 0 000 8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0L15.95 6.05M6.05 17.95l-1.414 1.414" />
                </svg>

              </div>

              <p className="text-sm">
                Нутрициолог Вероника <br />
                vnk_fitness
              </p>

            </div>

          </div>

          <img
            className="w-full max-w-sm lg:max-w-md"
            src={img17}
            alt=""
          />

        </div>

      </div>



      <div className={`flex flex-col md:flex-row items-center justify-center gap-6 py-10 
${theme === "dark" ? "bg-gray-800" : ""}`}>

        <img
          className="w-full max-w-xs md:max-w-md"
          src={img23}
          alt=""
        />

        <img
          className="w-full max-w-xs md:max-w-md"
          src={img24}
          alt=""
        />

      </div>
      <section className={`px-4 py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">

          <div className="max-w-md text-center lg:text-left">

            <h2 className="text-3xl md:text-4xl font-bold">
              Пробный рацион
            </h2>

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-500"} mt-6`}>
              Сомневаетесь? Начните с пробного меню на два дня
            </p>

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-500"} mt-2`}>
              Попробуйте полноценную дневную программу всего за 2 900 ₽
            </p>

            <button className="mt-8 bg-[#4E8C73] text-white px-6 py-3 rounded-full">
              Попробовать
            </button>

          </div>


          <div className="relative w-40 h-40 md:w-64 md:h-64">

            <div className="absolute w-32 h-32 md:w-52 md:h-52 bg-[#D8D3B5] rounded-full left-0 top-0"></div>

            <div className="absolute w-20 h-20 md:w-32 md:h-32 bg-[#8E95A1] rounded-full right-0 bottom-0"></div>

          </div>

        </div>

      </section>
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-xl">
            <p className="text-3xl md:text-4xl font-bold">
              Пробный рацион
            </p>

            <p className="text-gray-600 mt-6">
              Сомневаетесь? Протестируйте наш сервис и еду.
              Начните с пробного меню на два дня со скидкой 20% за 2 800 ₽ (1 200 ккал)
            </p>

            <button className="mt-6 bg-[#4E8C73] text-white px-6 py-3 rounded-full">
              Попробовать
            </button>
          </div>

        </div>
      </div>



      <div className="bg-[#B28F78] rounded-2xl p-8 mt-16 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="text-white">

          <p className="text-2xl font-bold">
            Будьте всегда в курсе!
          </p>

          <p className="text-sm mt-2 opacity-80">
            Подпишитесь на рассылку и будьте всегда в курсе новинок, акций и новостей
          </p>

        </div>


        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

          <input
            className="px-6 py-3 rounded-full bg-white w-full text-black"
            placeholder="Укажите вашу почту"
          />

          <button className="bg-[#4E8C73] text-white px-6 py-3 rounded-full">
            Подписаться
          </button>

        </div>

      </div>

    </div>
  );
};

export default Contact;