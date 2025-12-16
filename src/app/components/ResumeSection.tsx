import React from 'react';
import Image from 'next/image';


export default function ResumeSection() {
  return (
    <section id="resume" className="container mx-auto py-20 px-6 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">Resume</h2>
      <div className="max-w-4xl mx-auto text-center">
        <a 
          href="/image.png" // Place your PDF in public/resume.pdf
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Download Resume (PDF)
        </a>
        
        <div className="mt-12 grid md:grid-cols-2 gap-12 text-left">
          <div>
            <h3 className="text-2xl font-bold mb-4">Experience</h3>
            <ul className="space-y-4">
              <li><strong>Designer</strong> — Perka (2018–2022)</li>
              <li><strong>Brand Designer</strong> — RookieUP (2016–2018)</li>
              <li><strong>Freelance Designer</strong> — Various Clients (2014–Present)</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Skills</h3>
            <ul className="space-y-2">
              <li>Figma, Adobe XD, Illustrator, Photoshop</li>
              <li>UI/UX Design, Branding, Illustration</li>
              <li>Print Design, Motion Graphics</li>
              <li>HTML/CSS, Basic React</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}