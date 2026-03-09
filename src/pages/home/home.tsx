import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

import img1 from "../../images/img1.png";
import img2 from "../../images/img2.png";
import img3 from "../../images/img3.png";
import img4 from "../../images/img4.png";
import img5 from "../../images/img5.png";
import img6 from "../../images/img6.png";
import img7 from "../../images/img7.png";
import img8 from "../../images/img8.png";
import img9 from "../../images/img9.png";
import img10 from "../../images/img10.png";
import img11 from "../../images/img11.png";
import img12 from "../../images/img12.png";
import img13 from "../../images/img13.png";
import img14 from "../../images/img14.png";
import img15 from "../../images/img15.png";
import img16 from "../../images/img16.png";
import img17 from "../../images/img17.png";

const Home = () => {

  const { theme } = useContext(ThemeContext)

  const bgMain = theme === "dark" ? "bg-gray-900 text-white" : "bg-[#F5F3F0]"
  const bgCard = theme === "dark" ? "bg-gray-800" : "bg-white"
  const textSub = theme === "dark" ? "text-gray-300" : "text-gray-600"
  const textColor = theme === "dark" ? "text-gray-300" : "text-gray-600"
  return (

    <div className={`w-full transition duration-300 ${bgMain}`}>
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-xl">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Доставка прогрессивного питания для гурманов
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-[#6C8E7B] text-white px-6 py-3 rounded-full">
              Подобрать питание
            </button>
            <button className="border border-[#6C8E7B] text-[#6C8E7B] px-6 py-3 rounded-full">
              Получить консультацию
            </button>

          </div>

        </div>

        <img src={img1} className="w-[260px] md:w-[450px] mt-10 md:mt-0" />

      </div>


      <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">

        <img src={img2} className="w-[200px] md:w-[280px]" />

        <div>

          <h2 className="text-2xl md:text-4xl font-bold mb-6">
            Еда, которая сделает тебя лучше!
          </h2>

          <p className={`${textSub} mb-4`}>
            Мы помогаем создавать новое качество жизни для наших клиентов.
          </p>

          <p className={textSub}>
            Для этого мы создали новый уникальный продукт на рынке доставки еды.
          </p>

        </div>

      </div>
      <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">


        <div>

          <h2 className="text-2xl md:text-4xl font-bold mb-6">
            Еда, которая сделает тебя лучше!
          </h2>

          <p className={`${textSub} mb-4`}>
            Мы помогаем создавать новое качество жизни для наших клиентов.
          </p>

          <p className={textSub}>
            Для этого мы создали новый уникальный продукт на рынке доставки еды.
          </p>

        </div>
        <img src={img3} className="w-[200px] md:w-[280px]" />
      </div>
      <div className="px-4 py-10">
        <div className={`max-w-7xl mx-auto rounded-3xl p-8 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#D8D1B2]"}`}>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Подберите рацион для своих целей
          </h2>

          <div className="flex flex-wrap gap-4 items-center">

            <div className={`flex rounded-full overflow-hidden ${theme === "dark" ? "bg-gray-700" : "bg-white"}`}>
              <button className={`${theme === "dark" ? "bg-gray-600 text-white" : "bg-[#E8E4D2]"} px-4 py-2`}>
                Ж
              </button>
              <button className="px-4 py-2">
                М
              </button>
            </div>

            <input
              className={`px-5 py-3 rounded-full outline-none ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш вес"
            />

            <input
              className={`px-5 py-3 rounded-full outline-none ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш рост"
            />

            <input
              className={`px-5 py-3 rounded-full outline-none ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}
              placeholder="Ваш возраст"
            />

            <select className={`px-5 py-3 rounded-full outline-none ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}>
              <option>Активность</option>
            </select>

            <select className={`px-5 py-3 rounded-full outline-none ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white"}`}>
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
  ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>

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
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="text-xl font-semibold">900 ккал</p>
              <p className="text-sm text-gray-500">3 блюда</p>
            </div>

            <div className="px-8 py-6 w-55 bg-[#D8C4A9] rounded-2xl">
              <p className="text-xl font-semibold">1250 ккал</p>
              <p className="text-sm text-gray-500">4 блюда</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="text-xl font-semibold">1600 ккал</p>
              <p className="text-sm text-gray-500">5 блюд</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="text-xl font-semibold">2050 ккал</p>
              <p className="text-sm text-gray-500">6 блюд</p>
            </div>

            <div className={`px-8 py-6 w-55 rounded-2xl 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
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
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="font-semibold">Пробные 2 дня</p>
              <p className="text-sm text-gray-500">за 2 900 ₽</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="font-semibold">1 неделя</p>
              <p className="text-sm text-gray-500">1700 ₽ в день</p>
            </div>

            <div className="px-8 py-6 w-full sm:w-[220px] bg-[#D8C4A9] rounded-2xl text-center">
              <p className="font-semibold">2 недели</p>
              <p className="text-sm text-gray-500">1600 ₽ в день</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="font-semibold">3 недели</p>
              <p className="text-sm text-gray-500">1520 ₽ в день</p>
            </div>

            <div className={`px-8 py-6 w-full sm:w-[220px] rounded-2xl text-center 
      ${theme === "dark" ? "border-gray-600 border" : "border"}`}>
              <p className="font-semibold">4 недели</p>
              <p className="text-sm text-gray-500">1450 ₽ в день</p>
            </div>

          </div>

          <div className="flex items-center gap-4 mt-10 flex-wrap">

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} text-sm`}>
              Выберите, сколько дней в неделю вы хотите питаться
            </p>

            <div className="flex gap-3">

              <div className="w-10 h-10 rounded-full bg-[#D8C4A9] flex items-center justify-center">
                5
              </div>

              <div className={`w-10 h-10 rounded-full flex items-center justify-center 
        ${theme === "dark" ? "border-gray-500 border" : "border"}`}>
                6
              </div>

              <div className={`w-10 h-10 rounded-full flex items-center justify-center 
        ${theme === "dark" ? "border-gray-500 border" : "border"}`}>
                7
              </div>

            </div>

          </div>

        </div>
      </div>

      <p className={`text-sm mt-3 ml-50 ${theme === "dark" ? "text-gray-300" : "text-[#9A7E63]"}`}>
        6 блюд. Калорийность — 1235 ккал. Белки — 103 г; жиры — 37 г; углеводы — 120 г
      </p>

      <div className="flex ml-50 flex-wrap gap-3 mt-6">

        <button className={`px-6 py-2 rounded-full 
  ${theme === "dark" ? "border border-gray-500 text-white" : "border"}`}>
          понедельник
        </button>

        <button className={`px-6 py-2 rounded-full 
  ${theme === "dark" ? "border border-gray-500 text-white" : "border"}`}>
          вторник
        </button>

        <button className={`px-6 py-2 rounded-full 
  ${theme === "dark" ? "border border-gray-500 text-white" : "border"}`}>
          четверг
        </button>

        <button className="px-6 py-2 bg-[#D8C4A9] rounded-full">
          пятница
        </button>

        <button className={`px-6 py-2 rounded-full 
  ${theme === "dark" ? "border border-gray-500 text-white" : "border"}`}>
          суббота
        </button>

        <button className={`px-6 py-2 rounded-full 
  ${theme === "dark" ? "border border-gray-500 text-white" : "border"}`}>
          воскресенье
        </button>

      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
          <div>
            <img src={img6} className="mx-auto w-[180px]" />
            <p className="text-sm text-gray-400 mt-4">
              Завтрак
            </p>
            <p className="font-medium">
              Утренний боул с перепелиным яйцом
            </p>
          </div>
          <div>
            <img src={img5} className="mx-auto w-[180px]" />
            <p className="text-sm text-gray-400 mt-4">
              Обед
            </p>
            <p className="font-medium">
              Боул с куриными фрикадельками
            </p>
          </div>
          <div>
            <img src={img6} className="mx-auto w-[180px]" />
            <p className="text-sm text-gray-400 mt-4">
              Полдник
            </p>
            <p className="font-medium">
              Кукурузные блинчики
            </p>
          </div>
          <div>
            <img src={img7} className="mx-auto w-[180px]" />
            <p className="text-sm text-gray-400 mt-4">
              Ужин
            </p>
            <p className="font-medium">
              Морепродукты в соусе
            </p>
          </div>
        </div>
      </div>

      {/* FEATURES */}

      <div className="max-w-7xl mx-auto px-4 py-20">

        <h2 className="text-3xl font-bold mb-12">
          О нашем сервисе
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>

            <img className="w-16 mb-5" src={img9} />

            <p className="text-xl font-bold">
              Мы используем деликатные технологии приготовления блюд
            </p>

            <p className={`${textSub} mt-3`}>
              Сухой гриль, запекание и су-вид.
            </p>

          </div>

          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>

            <img className="w-16 mb-5" src={img10} />

            <p className="text-xl font-bold">
              Меню из 90 блюд
            </p>

            <p className={`${textSub} mt-3`}>
              Сбалансированные блюда без повторов.
            </p>

          </div>

          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>

            <img className="w-16 mb-5" src={img11} />

            <p className="text-xl font-bold">
              Здоровые рецепты
            </p>

            <p className={`${textSub} mt-3`}>
              Без сахара, белой муки и консервантов.
            </p>

          </div>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">

          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>

            <img className="w-16 mb-5" src={img12} />

            <p className="text-xl font-bold">
              Гарантия возврата            </p>

            <p className={`${textSub} mt-3`}>
              100%-ная гарантия возврата денежных средств за предоплаченные дни, если что-то не понравилось в течение первой недели
            </p>

          </div>
          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>
            <img className="w-16 mb-5" src={img13} />
            <p className="text-xl font-bold">
              Контроль температуры
            </p>
            <p className={`${textSub} mt-3`}>
              Все курьеры оснащены сумками-холодильниками, что позволяет сохранять температурный режим от 2°C до 4°C от кухни до ваших рук
            </p>
          </div>
          <div className={`p-6 rounded-2xl shadow ${bgCard}`}>
            <img className="w-16 mb-5" src={img14} />
          <p className="text-xl font-bold">
             Здоровые рецепты
            </p>
        
          <p className={`${textSub} mt-3`}>
              Все блюда доставляем в экоупаковке из крафтового картона со столовыми приборами  из кукурузного крахмала
      </p>
    
          </div>
</div>       

      </div>

          {/* MAP */}

  <section className={`px-4 py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F5F1EC]"}`}>

    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">

      <div className="max-w-xl">

        <p className={textColor}>
          Доставка правильного питания «Пора поесть» — это специально разработанные программы здорового, раздельного и, несомненно, вкусного питания.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold text-[#4D8F76] mt-6 leading-snug">
          Уникальность проекта заключается в объединении медицинских знаний и современных методов приготовления пищи.
        </h2>

        <p className={`${textColor} mt-6`}>
          Программы питания разработаны шеф-поваром нашей компании совместно с диетологами.
          А это предполагает, что организм регулярно будет получать в необходимом количестве
          и оптимальных соотношениях многие питательные вещества — белки, жиры, жиры, воду,
          минеральные вещества и витамины.
        </p>

      </div>


      <img src={img15} className="rounded-2xl w-100" alt="" />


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

        <button className="border-2 border-green-500 text-green-600 py-3 rounded-full">
          По городу бесплатно
        </button>

        <button className="border-2 border-blue-500 text-blue-600 py-3 rounded-full">
          Пригород 25 км — 100 ₽
        </button>

        <button className="border-2 border-yellow-500 text-yellow-600 py-3 rounded-full">
          Пригород 35 км — 300 ₽
        </button>

        <button className="border-2 border-red-500 text-red-600 py-3 rounded-full">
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
<div className={`py-20 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-[#F3EFEA]"}`}>
  <div className="max-w-5xl mx-auto px-4">

    <p className="text-3xl md:text-4xl font-bold mb-8">
      Частые вопросы
    </p>

    <div className="flex flex-wrap gap-3 mb-10">

      <button className={`px-5 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
        Продукты
      </button>

      <button className={`px-5 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
        Программы
      </button>

      <button className="px-5 py-2 rounded-full bg-[#D6C7B2]">
        Оплата и доставка
      </button>

      <button className={`px-5 py-2 rounded-full ${theme === "dark" ? "border border-gray-500" : "border"}`}>
        Хранение
      </button>

    </div>

    <div className="space-y-4">

      <div className={`${theme === "dark" ? "bg-gray-700 hover:bg-gray-600" : "bg-white hover:bg-gray-50"} rounded-2xl p-5 flex justify-between items-center transition`}>
        <p className="font-semibold">
          Как я могу оплатить заказ?
        </p>

        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <div className={`${theme === "dark" ? "bg-gray-700" : "bg-white"} rounded-2xl p-5`}>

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

      <div className={`${theme === "dark" ? "bg-gray-700 hover:bg-gray-600" : "bg-white hover:bg-gray-50"} rounded-2xl p-5 flex justify-between items-center transition`}>
        <p className="font-semibold">
          Могу ли я перенести день доставки?
        </p>

        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <div className={`${theme === "dark" ? "bg-gray-700 hover:bg-gray-600" : "bg-white hover:bg-gray-50"} rounded-2xl p-5 flex justify-between items-center transition`}>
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
</div>

<div className="py-20 px-4">

  <div className={`max-w-7xl mx-auto rounded-3xl flex flex-col lg:flex-row items-center justify-between p-10 gap-10 
  ${theme === "dark" ? "bg-[#5f7560]" : "bg-[#9BB48F]"}`}>

    <div className="text-white max-w-xl">

      <p className="text-3xl md:text-4xl font-bold">
        Бесплатная консультация диетолога
      </p>

      <div className="flex flex-col md:flex-row gap-4 mt-8">

        <input
          className={`px-6 py-3 rounded-full w-full md:w-auto outline-none
          ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white text-black"}`}
          placeholder="Ваше имя"
        />

        <input
          className={`px-6 py-3 rounded-full w-full md:w-auto outline-none
          ${theme === "dark" ? "bg-gray-700 text-white" : "bg-white text-black"}`}
          placeholder="Телефон"
        />

      </div>

      <button className="bg-[#4E8C73] px-8 py-3 rounded-full mt-6">
        Отправить заявку
      </button>

      <div className="flex items-center gap-3 mt-6">

        <div className="w-10 h-10 border rounded-full flex items-center justify-center">

          <svg
            className="w-5 h-5"
            fill="none"
            stroke="white"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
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
<section className={`px-4 py-20 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#F5F1EC]"}`}>

  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">

    <div className="max-w-md">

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

    <div className="relative w-64 h-64">

      <div className={`absolute w-52 h-52 rounded-full left-0 top-0 
      ${theme === "dark" ? "bg-gray-600" : "bg-[#D8D3B5]"}`}></div>

      <div className={`absolute w-32 h-32 rounded-full right-0 bottom-0 
      ${theme === "dark" ? "bg-gray-500" : "bg-[#8E95A1]"}`}></div>

    </div>

  </div>

</section>
</div>
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#B28F78] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <p className="text-2xl font-bold">
                Будьте всегда в курсе!
              </p>
              <p className="text-sm mt-2 opacity-80">
                Подпишитесь на рассылку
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

      </div>

    </div>
  )

}

export default Home