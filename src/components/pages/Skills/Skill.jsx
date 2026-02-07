
import htmlicon from "../../../../public/htmlicon.png"
import CSSICON from "../../../../public/CSSICON.png"
import javascrpitlogo from "../../../../public/javascriptlogo.png"
import reactlogo from "../../../../public/reactlogo.jpeg"
import nodejslogo from "../../../../public/nodejslogo.svg"
import mongodblogo from "../../../../public/mongodblogo.svg"
export const Skill = () => {
  return (
    <div className="bg-slate-300">
    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
      <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
        <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
          <span className="relative inline-block">
            <span className="relative"></span>
          </span>{' '}
          Building responsive web applications with following frameworks & tools
        </h2>
        <p className="text-base text-gray-700 md:text-lg font-semibold">
          The Tech Stacks I work with
        </p>
      </div>
      <div className="grid grid-cols-2 gap-5 row-gap-6 mb-10 sm:grid-cols-3 lg:grid-cols-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
           <img src={htmlicon} alt="HTML5" className="w-16 h-16 object-cover"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />
          </div>
          <h6 className="mb-2 font-semibold leading-5">HTML</h6>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
           <img src={CSSICON} alt="CSS3" className="w-18 h-18 object-cover"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />

          </div>
          <h6 className="mb-2 font-semibold leading-5">CSS</h6>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
            <img src={javascrpitlogo} alt="JavaScript" className="w-22 h-22 object-cover"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />
            
          </div>
          <h6 className="mb-2 font-semibold leading-5">JavaScript</h6>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
             <img src={reactlogo} alt="React" className="w-20 h-20 rounded-full object-contain"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />
          
          </div>
          <h6 className="mb-2 font-semibold leading-5">React Js</h6>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
           <img src={nodejslogo} alt="Node.js" className="w-20 h-20  object-cover"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />
          
          </div>
          <h6 className="mb-2 font-semibold leading-5">Node Js</h6>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-50 sm:w-24 sm:h-24">
            <img src={mongodblogo} alt="MongoDB" className="w-23 h-23  object-cover rounded-full"/>
              <polygon
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                points="29 13 14 29 25 29 23 39 38 23 27 23"
              />
            
          </div>
          <h6 className="mb-2 font-semibold leading-5">MongoDB</h6>
        </div>
      </div>
      <div className="text-center">
        
          
        
      </div>
    </div>
    </div>
  );
};