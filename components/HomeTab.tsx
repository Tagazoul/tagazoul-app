// components/HomeTab.tsx

import React, { useState, useEffect } from 'react';
import {
  SiHtml5,
  SiC,
  SiWordpress,
  SiReplit,
  SiMsi,
  SiUbuntu,
  SiPython,
  SiPhp,
  SiMysql,
  SiNpm,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiVuedotjs,
  SiNuxtdotjs,
  SiAndroid,
  SiTailwindcss,
  SiGit,
  SiVercel,
  SiAppletv,
  SiApple,
  SiMarkdown,
  SiCplusplus,
  SiStreamlit,
  SiDjango,
  SiLangchain,
  SiPytorch,
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiGooglecloud,
  SiAlibabacloud,
  SiAmazonwebservices,
  SiWechat,
  SiWheniwork
} from 'react-icons/si'
import { FaLaptopCode } from "react-icons/fa";
import {
  BsLaptop,
  BsChatSquareTextFill,
  BsNintendoSwitch,
  BsPlaystation,
  BsSpeaker,
  BsSmartwatch,
  BsAward,
  BsBook,
  BsFillTrophyFill,
  BsRouter,
  BsPersonWorkspace,
  BsLinkedin,
  BsPhone,
  BsGithub,
  BsTv,
} from 'react-icons/bs'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible'
const HomeTab: React.FC = () => {
  // Random motivational speeches
  const motivationalSpeeches = [
    "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle. - Steve Jobs",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "You miss 100% of the shots you don't take. - Wayne Gretzky",
    "The only limit to our realization of tomorrow will be our doubts of today. - Franklin D. Roosevelt"
  ];
  const skillCategories = [
  {
      title: 'Programming Language',
      skills: [
        { name: 'Python', icon: <SiPython /> },
        { name: 'TypeScript', icon: <SiTypescript /> },
        { name: 'JavaScript', icon: <SiJavascript /> },
        { name: 'C++', icon: <SiCplusplus /> },
        { name: 'C', icon: <SiC /> },
        { name: 'SQL', icon: <SiMysql /> },
      ],
    },
    {
      title: 'Stack/Framework',
      skills: [
        { name: 'Next.js', icon: <SiNextdotjs /> },
        { name: 'React', icon: <SiReact /> },
        { name: 'Node.js', icon: <SiNodedotjs /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
        { name: 'Git', icon: <SiGit /> },
        { name: 'PostgreSQL', icon: <SiPostgresql /> },
        { name: 'Streamlit', icon: <SiStreamlit /> },
        { name: 'Nuxt.js', icon: <SiNuxtdotjs /> },
        { name: 'Gradio', icon: <FaLaptopCode /> },
        { name: 'Django', icon: <SiDjango /> },
        { name: 'Langchain', icon: <SiLangchain /> },
        { name: 'Docker', icon: <SiDocker /> },
        { name: 'Kubernetes', icon: <SiKubernetes /> },
        { name: 'Terraform', icon: <SiTerraform /> },
        { name: 'Google Cloud', icon: <SiGooglecloud /> },
        { name: 'Alibaba Cloud', icon: <SiAlibabacloud /> },
        { name: 'AWS', icon: <SiAmazonwebservices /> },

      ],
    },
    {
      title: 'Languages',
      skills: [
        { name: 'French', icon: <BsChatSquareTextFill /> },
        { name: 'English', icon: <BsChatSquareTextFill /> },
        { name: 'Chinese (HSK6)', icon: <BsChatSquareTextFill /> },


      ],
    },
    // {
    //   title: 'Education & Experience',
    //   skills: [
    //     {
    //       name: 'Hunan university, bachelor of Electronic Science and Technology.',
    //       icon: <BsBook />,
    //     },
    //     {
    //       name: 'Hunan university, student pursuing a MA degree of Software Engineering.',
    //       icon: <BsBook />,
    //     },
    //     { name: 'Valeo AI Engineer）', icon: <BsPersonWorkspace /> },
    //   ],
    // },
  ]
  const contacts = [
    { name: 'Wechat', icon: <SiWechat />, value: 'Shaoyang_J_' },
    { name: 'LinkedIn', icon: <BsLinkedin />, value: 'linkedin.com/in/shaoyang-jacques-97922b186' },
    { name: 'GitHub', icon: <BsGithub />, value: 'github.com/tagazoul' },
  ]
  // State for random speech (client-side only)
  const [randomSpeech, setRandomSpeech] = useState<string>(motivationalSpeeches[0]);

  // Generate random speech on client side only to avoid hydration mismatch
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * motivationalSpeeches.length);
    setRandomSpeech(motivationalSpeeches[randomIndex]);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Portfolio Header */}
      <div className="max-w-4xl mx-auto animate-slide-in-bottom">
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row items-center">
            {/* Profile Picture */}
            <div className="w-32 rounded-full overflow-hidden border-4 border-white shadow-md mb-6 md:mb-0 md:mr-8">
                      <img 
                        src="ai_stack_pp.png" 
                        alt="Profile Picture" 
                        className="w-full h-full object-cover"
                      />
                    </div>
            
            {/* Welcome Section */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Welcome
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                Designing efficient solutions. Connecting frameworks. Automating the mundane.
              </p>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <p className="text-gray-700 italic">
                  "{randomSpeech}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Skills & Education Section */}



        {/* Collapsible Skills Section */}
        <Collapsible className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8 overflow-hidden animate-slide-in-bottom">
          <CollapsibleTrigger className="w-full px-8 py-6 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between text-left">
            <h2 className="text-2xl font-bold text-gray-800">My Skills</h2>
            <span className="text-gray-500 text-xl">▼</span>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-8 py-6 bg-white">
            <div className="space-y-6">
              {skillCategories.map((category, index) => (
                <div key={index}>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{category.title}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="text-xl text-blue-500">
                          {skill.icon}
                        </div>
                        <span className="text-gray-700">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 animate-slide-in-bottom">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="flex items-center gap-2 p-2">
                <div className="text-lg text-blue-500">
                  {contact.icon}
                </div>
                <span className="text-gray-700 text-sm">{contact.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div>
          <footer className="text-center text-gray-500 text-sm mt-8">
            © {new Date().getFullYear()} Tagazoul. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
};

export default HomeTab;