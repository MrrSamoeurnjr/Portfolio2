import Image from 'next/image';



export default function RookieUPSection() {
  return (
    <section id="rookieup" className="container mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">RookieUP</h2>
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <Image 
          src="/images/rookieup-hero.jpg" // Use the Cars image or a banner
          alt="RookieUP"
          width={800}
          height={400}
          className="rounded-xl shadow-xl mx-auto"
        />
        <div className="text-lg max-w-3xl mx-auto space-y-4">
          <p>
            RookieUP is a mentorship platform that connects aspiring designers with industry professionals.
          </p>
          <p>
            I contributed to the branding, UI/UX design, and marketing materials — including the iconic 
            Cars-inspired illustration campaign that helped define the fun and approachable voice of the brand.
          </p>
          <p className="font-semibold">
            Role: Brand Designer & Illustrator
          </p>
        </div>
      </div>
    </section>
  );
}