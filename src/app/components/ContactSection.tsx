'use client'

import { useState } from "react"
import { Mail, Linkedin, Briefcase, Dribbble, Send } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://formspree.io/f/movgzqyd', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="container mx-auto py-20 px-6 bg-linear-to-b from-pink-50 to-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h2>
        <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
          I'm always open to new opportunities, collaborations, or just a friendly chat about design.
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-8 mb-20">
          <a
            href="mailto:your.email@example.com"
            className="group flex flex-col items-center gap-2 text-gray-600 hover:text-black transition"
          >
            <div className="p-4 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition">
              <Mail size={28} />
            </div>
            <span className="text-sm">Email</span>
          </a>

          <a
            href="https://linkedin.com/in/samoeurn-art-685a07319/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 text-gray-600 hover:text-black transition"
          >
            <div className="p-4 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition">
              <Linkedin size={28} />
            </div>
            <span className="text-sm">LinkedIn</span>
          </a>

          <a
            href="https://www.behance.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 text-gray-600 hover:text-black transition"
          >
            <div className="p-4 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition">
              <Briefcase size={28} />
            </div>
            <span className="text-sm">Behance</span>
          </a>

          <a
            href="https://dribbble.com/samoeurn-art"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 text-gray-600 hover:text-black transition"
          >
            <div className="p-4 bg-gray-100 rounded-full group-hover:bg-black group-hover:text-white transition">
              <Dribbble size={28} />
            </div>
            <span className="text-sm">Dribbble</span>
          </a>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:outline-none transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:outline-none transition"
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            required
            value={formData.message}
            onChange={handleChange}
            className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:outline-none transition resize-none"
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
            <Send size={20} />
          </button>

          {status === 'success' && (
            <p className="text-green-600 font-medium">Message sent successfully! I'll get back to you soon ✨</p>
          )}
          {status === 'error' && (
            <p className="text-red-600 font-medium">Oops! Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  );
}