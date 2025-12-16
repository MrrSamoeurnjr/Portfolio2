import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="container mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Image 
            src="/images/profile.jpg" // Add your photo here
            alt="Your Name"
            width={400}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="text-lg space-y-4">
          <p>
            Hi! I'm a passionate designer with experience in digital design, illustration, 
            and branding. I love creating meaningful experiences through clean and thoughtful design.
          </p>
          <p>
            I've worked with startups like Perka and RookieUP, and contributed to projects 
            ranging from mobile apps to print collateral and event branding.
          </p>
          <p>
            When I'm not designing, you can find me sketching, exploring new tools, 
            or mentoring upcoming designers.
          </p>
        </div>
      </div>
    </section>
  );
}