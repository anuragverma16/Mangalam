import { siteConfig } from '../config/siteConfig';

export const About = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-primary-500 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Mangalam</h1>
          <p className="text-xl opacity-90">Fashion for Everyone, Quality You Can Trust</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Our Story */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-dark-100 leading-relaxed mb-4">
            Mangalam is a premier fashion destination dedicated to bringing the latest trends and timeless styles to customers across India. We believe that fashion should be accessible to everyone, and that quality shouldn't be compromised.
          </p>
          <p className="text-dark-100 leading-relaxed">
            Founded with a passion for fashion, Mangalam has grown to become a trusted name for thoughtfully selected women's and kids' clothing.
          </p>
        </section>

        {/* Mission and Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <section>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-dark-100 leading-relaxed">
              To provide high-quality fashion products at affordable prices, ensuring every customer finds something that makes them feel confident and beautiful.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-dark-100 leading-relaxed">
              To become the most loved fashion brand in India, known for quality, variety, and exceptional customer service.
            </p>
          </section>
        </div>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Quality', desc: 'Premium fabrics and craftsmanship' },
              { title: 'Authenticity', desc: '100% genuine products guaranteed' },
              { title: 'Customer First', desc: 'Your satisfaction is our priority' },
              { title: 'Innovation', desc: 'Latest trends and timeless styles' },
            ].map((value, idx) => (
              <div key={idx} className="bg-light-100 p-6 rounded">
                <h3 className="font-bold text-lg mb-2 text-primary-500">{value.title}</h3>
                <p className="text-dark-100">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Collections */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Collections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Women\'s Fashion', items: ['Sarees', 'Kurtis', 'Dresses', 'Ethnic Wear'] },
              { name: 'Kids\' Fashion', items: ['Casual Wear', 'Party Wear', 'Ethnic Wear', 'School Wear'] },
            ].map((collection, idx) => (
              <div key={idx} className="border rounded p-6">
                <h3 className="font-bold text-lg mb-3 text-primary-500">{collection.name}</h3>
                <ul className="text-dark-100 space-y-2">
                  {collection.items.map((item, i) => (
                    <li key={i}>✓ {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-light-100 p-8 rounded">
          <h2 className="text-2xl font-bold mb-6">Contact {siteConfig.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-dark-100 mb-4">
                <strong>Address:</strong><br />
                {siteConfig.address}<br />
                PIN: {siteConfig.pincode}
              </p>
              <p className="text-dark-100">
                <strong>Store Timings:</strong><br />
                {siteConfig.openingTime} - {siteConfig.closingTime}
              </p>
            </div>
            <div>
              <p className="text-dark-100 mb-4">
                <strong>Email:</strong><br />
                <a href={`mailto:${siteConfig.email}`} className="text-primary-500 hover:underline">
                  {siteConfig.email}
                </a>
              </p>
              <p className="text-dark-100">
                <strong>Phone:</strong><br />
                <a href={`tel:${siteConfig.phone}`} className="text-primary-500 hover:underline">
                  {siteConfig.phone}
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
