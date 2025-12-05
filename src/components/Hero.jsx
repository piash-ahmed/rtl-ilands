export default function Hero() {
  return (
    <section className="pt-19.5 pb-12 relative">
      <div className="container">
        <div className="flex flex-wrap flex-row-reverse justify-between">
          <div className="w-[47.2%] p-7.5 shadow-[0_4px_4px_rgba(0,0,0,25%)] rounded-3xl bg-white">
            <div className="flex flex-row-reverse items-start gap-x-2">
              <div className="w-[66%]">
                <figure>
                  <img
                    className="rounded-3xl"
                    src="../../public/large-image.png"
                    alt="place-image"
                  />
                </figure>
                <div className="flex gap-x-[3px] justify-end-safe my-2">
                  <div className="flex items-center bg-light-orange gap-x-3 p-[3px] rounded-[10px] text-[12px] font-medium font-assistant">
                    <span>שתף</span>
                    <span>
                      <img src="../../public/circles-3.png" alt="3-circle" />
                    </span>
                  </div>
                  <div className="flex items-center bg-light-orange gap-x-3 p-[3px] rounded-[5px] text-[12px] font-medium font-assistant">
                    <span>מועדפים</span>
                    <span>
                      <img
                        src="../../public/heart-plus.png"
                        alt="heart-plus-icon"
                      />
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap w-[34%] justify-between gap-y-[7px]">
                <figure className="w-[49%]">
                  <img
                    className="h-23 w-full object-cover rounded-[10px]"
                    src="../../public/small1.png"
                    alt="place-image"
                  />
                </figure>
                <figure className="w-[49%]">
                  <img
                    className="h-23 w-full object-cover rounded-[10px]"
                    src="../../public/small2.png"
                    alt="place-image"
                  />
                </figure>
                <figure className="w-[49%]">
                  <img
                    className="h-23 w-full object-cover rounded-[10px]"
                    src="../../public/small3.png"
                    alt="place-image"
                  />
                </figure>
                <figure className="w-[49%]">
                  <img
                    className="h-23 w-full object-cover rounded-[10px]"
                    src="../../public/small4.png"
                    alt="place-image"
                  />
                </figure>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="w-[45.6%]">
                <h5 className="text-2xl mb-5 leading-4">
                  מתחם המייסדים, נס ציונה
                </h5>
                <div className="flex space-y-2 flex-wrap justify-between mb-6">
                  <div className="text-center">
                    <h6 className="text-[14px] pb-2.5 relative after:absolute after:content-[''] after:w-full after:h-[5px] after:bg-light-orange2 after:bottom-1.5 after:right-0 after:rounded-full">
                      ייעוד
                    </h6>
                    <p className="font-inter text-[12px]">מגורים</p>
                  </div>
                  <div className="text-center">
                    <h6 className="text-[14px] pb-2.5 relative after:absolute after:content-[''] after:w-full after:h-[5px] after:bg-light-orange2 after:bottom-1.5 after:right-0 after:rounded-full">
                      מצב תכנוני
                    </h6>
                    <p className="font-inter text-[12px]">הכנת מפורטת</p>
                  </div>
                  <div className="text-center">
                    <h6 className="text-[14px] pb-2.5 relative after:absolute after:content-[''] after:w-full after:h-[5px] after:bg-light-orange2 after:bottom-1.5 after:right-0 after:rounded-full">
                      אומדן שווי למ״ר
                    </h6>
                    <p className="font-inter text-[12px]"> 4,900 - 5,400 ₪</p>
                  </div>
                </div>
                <div>
                  <div className="mb-2">
                    <h5 className="font-assistant font-inter-normal text-[rgba(0,0,0,70%)] mb-1 text-sm">
                      כדאיות השקעה
                    </h5>
                    <div
                      style={{ "--bar-width": "90%" }}
                      className="bar-animate w-full h-[7px] rounded-full relative
    after:absolute after:content-[''] after:right-0 after:top-0 after:bottom-0 after:left-0 after:w-full after:h-full   after:rounded-full after:border-[1.5px] after:border-primary-orange
    before:absolute before:content-[''] before:w-[90%] before:h-full before:bg-[#63CA82] before:right-0 before:rounded-full   before:z-2"
                    ></div>
                  </div>
                  <div className="mb-2">
                    <h5 className="font-assistant font-inter-normal text-[rgba(0,0,0,70%)] mb-1 text-sm">
                      פוטנציאל תשואה
                    </h5>
                    <div
                      style={{ "--bar-width": "50%" }}
                      className="bar-animate w-full h-[7px] rounded-full relative
    after:absolute after:content-[''] after:right-0 after:top-0 after:bottom-0 after:left-0 after:w-full after:h-full   after:rounded-full after:border-[1.5px] after:border-primary-orange
    before:absolute before:content-[''] before:w-[50%] before:h-full before:bg-[#F6CA45] before:right-0 before:rounded-full   before:z-2"
                    ></div>
                  </div>
                  <div className="mb-2">
                    <h5 className="font-assistant font-inter-normal text-[rgba(0,0,0,70%)] mb-1 text-sm">
                      רמת סיכון
                    </h5>
                    <div
                      style={{ "--bar-width": "70%" }}
                      className="bar-animate w-full h-[7px] rounded-full relative
    after:absolute after:content-[''] after:right-0 after:top-0 after:bottom-0 after:left-0 after:w-full after:h-full   after:rounded-full after:border-[1.5px] after:border-primary-orange
    before:absolute before:content-[''] before:w-[70%] before:h-full before:bg-secondary-orange before:right-0 before:rounded-full  before:z-2"
                    ></div>
                  </div>
                </div>
              </div>
              <div className="w-[34.3%]">
                <div className="mb-4">
                  <h5 className="text-sm mb-1.5">יתרונות</h5>
                  <div className="bg-[#DEF4E5] p-3 pb-[17px] rounded-2xl">
                    <p className="text-[13px] font-assistant font-medium text-[rgba(0,0,0,75%)]">
                      מקודם ע"י חברה ממשלתית (דירה להשכיר). מיקום מרכזי בעיר עם
                      היצע נמוך וביקוש גבוה למגורים.
                    </p>
                  </div>
                </div>
                <div className="mb-4">
                  <h5 className="text-sm mb-1.5">חסרונות</h5>
                  <div className="bg-[#FDEFE0] p-3 pb-[17px] rounded-2xl">
                    <p className="text-[13px] font-assistant font-medium text-[rgba(0,0,0,75%)]">
                      התנגדות העירייה להיקפי הבינוי בתוכנית עלולה לגרום לעיכובים
                      בהתקדמות התוכנית.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-x-9.5 mt-10 *:transition-all *:duration-300">
              <a
                href="#"
                className="flex items-center hover:bg-primary-orange gap-x-1.5 text-sm bg-[#FAD96E] rounded-[10px] py-1.5 px-2"
              >
                <span>סקירה מפורטת</span>
                <img src="assets/img/h-icon5.svg" alt="note-page" />
              </a>
              <a
                href="#"
                className="flex items-center hover:bg-primary-orange gap-x-1.5 text-sm bg-[#FAD96E] rounded-[10px] py-1.5 px-2"
              >
                <span>מפה</span>
                <img src="assets/img/h-icon2.svg" alt="note-page" />
              </a>
              <a
                href="#"
                className="flex items-center hover:bg-primary-orange gap-x-1.5 text-sm bg-[#FAD96E] rounded-[10px] py-1.5 px-2"
              >
                <span>מסמכים וכתבות</span>
                <img src="assets/img/h-icon5.svg" alt="note-page" />
              </a>
            </div>
          </div>
          <div className="w-[51%]">
            <h1 className="lg:text-[75px] md:text-[50px] text-[35px] leading-20 mb-7.5">
              השקעות מבוססות{" "}
              <span className="text-primary-orange underline-offset-3 underline">
                בינה
              </span>
              בקרקעות ישראל
            </h1>
            <p className="lg:text-2xl md:text-lg text-base font-inter-normal mb-9">
              הכירו את
              <span className="text-secondary-orange font-inter-normal">Q</span>
              . העוזר האישי שלכם לאיתור וניתוח השקעות בקרקעות.{" "}
              <span className="text-secondary-orange">Q</span> <br /> הוא עוזר
              AI משוכלל שנועד ללוות משקיעים בקרקעות בעזרת ייעוץ מותאם אישית,
              תובנות בעלות ערך על נכסים, והכוונה אסטרטגית.
            </p>
            <div className="flex space-x-5.5 *:transition-all *:duration-300">
              <a
                href="#"
                className="flex items-center bg-light-orange2 gap-2 font-assistant font-semibold text-[20px] leading-7 tracking-[-2%] py-2 px-3 rounded-xl hover:bg-primary-orange"
              >
                <span>
                  <img
                    src="../../public/arrow-left-dual.svg"
                    alt="arrow-left-dual"
                  />
                </span>
                <span>התחברו עכשיו</span>
              </a>
              <a
                href="#"
                className="flex items-center bg-light-orange2 gap-2 font-assistant font-semibold text-[20px] leading-7 tracking-[-2%] py-2 px-3 rounded-xl hover:bg-primary-orange"
              >
                <span>
                  <img
                    src="../../public//arrow-left-dual.svg"
                    alt="arrow-left-dual"
                  />
                </span>
                <span>ענו על שאלון אפיון השקעה</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* circle  */}
      <div className="bg-[#FFFDF7] size-[235px] rounded-full absolute left-[40.5%] bottom-[-90px] -z-1"></div>
      {/* circle  */}
    </section>
  );
}
