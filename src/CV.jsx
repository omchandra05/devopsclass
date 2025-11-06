import React from 'react';
import greeting from './props';

greeting({name: "Om Chandra"});

function CV() {
  return (
    
    <div className="container mx-auto p-8 max-w-3xl">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
  
        <div className="bg-blue-600 text-white p-6">
          <h1 className="text-3xl font-bold font-serif italic">Om Chandra</h1>
          <greeting name="omprops"/>
          <p className="text-xl mt-2 font-serif italic">Web Developer</p>
          <div className="mt-4 font-serif">
            <p>📧 omchandracyber@gmail.com</p>
            <p>📱 +916206540917</p>
            <p>📍 phagwara</p>
          </div>
        </div>


        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 italic font-serif">About Me</h2>
          <p className="text-gray-600 font-serif">
            A passionate web developer with expertise in React, Tailwind CSS, and modern web technologies.
          </p>
        </div>

   
        <div className="p-6 border-t">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Experience</h2>
          <div className="mb-6">
            <h3 className="text-lg font-semibold font-serif">Senior Web Developer</h3>
            <p className="text-gray-600">Company Name • 2020 - Present</p>
            <ul className="list-disc ml-5 mt-2 text-gray-600">
              <p>Developed responsive web applications using React</p>
              <p>Led a team of 5 developers</p>
              <p>Implemented modern UI/UX designs</p>
            </ul>
          </div>
        </div>

        <div className="p-6 border-t">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'Node.js'].map((skill) => (
              <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 border-t">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Education</h2>
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Bachelor of Computer Science</h3>
            <p className="text-gray-600">Lovely Professional University • 2023 - 2027</p>
            <p className="text-gray-600 mt-2">GPA: 8/10</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CV;