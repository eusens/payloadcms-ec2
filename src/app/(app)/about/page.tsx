import Image from "next/image";

const industries = [
  {
    src: "/images/marine-industry.webp",
    alt: "marine industry",
    title: "Marine Industry",
  },
  {
    src: "/images/mining-industry.webp",
    alt: "Mining Industry",
    title: "Mining Industry",
  },
  {
    src: "/images/oil-and-gas.webp",
    alt: "Oil and Gas",
    title: "Oil and Gas",
  },
  {
    src: "/images/Oil-Refining-Process.webp",
    alt: "Oil Refining Process",
    title: "Oil Refining Process",
  },
  {
    src: "/images/Oil-Transportation.webp",
    alt: "Oil Transportation",
    title: "Oil Transportation",
  },
  {
    src: "/images/Water-Treatment-Desalination-Plant.webp",
    alt: "Water Treatment & Desalination Plant",
    title: "Water Treatment & Desalination Plant",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto px-4">
          Industrial automation products, services, and solutions for factory and
          process automation.
        </p>
      </section>

      {/* About Text */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-6 text-gray-700 leading-7">
            <p>
              Founded in 2008 and headquartered in Guangzhou, China, our company
              is committed to providing domestic and overseas industrial
              enterprises with a full range of products, services, and solutions
              for production process automation systems. In December 2017, the
              company was certified as a Guangzhou High-tech Enterprise.
            </p>

            <p>
              We have always followed the business philosophy that “people come
              first — talent is an enterprise’s core competitiveness,”
              continuously improving employee quality and capability through
              recruitment and training.
            </p>

            <p>
              Adhering to the service principle of “quality first, service
              first,” we use advanced equipment, technologies, and materials.
              Guided by scientific, rational, and safety-oriented principles,
              together with comprehensive after-sales service, we strive to
              deliver outstanding service to our customers.
            </p>

            <p>
              We are committed to providing customers in factory automation and
              process automation with innovative, reliable, and high-quality
              products, systems, applications, and services. We supply
              high-quality products to industrial customers across a wide range
              of sectors, including chemicals, petrochemicals, cement, pulp and
              paper, water treatment, environmental protection, and energy.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-12 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-black mb-10">
          Industries We Serve
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {industries.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              <div className="relative w-full h-56">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain p-4"
                />
              </div>

              <div className="p-4 text-center">
                <span className="block text-lg font-medium text-gray-800">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}