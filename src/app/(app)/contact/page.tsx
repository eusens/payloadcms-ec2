import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Truck,
  ShoppingCart,
  ShoppingBag,
  Headphones,
  LaptopMinimalCheck,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const features = [
    {
      icon: Truck,
      title: "Fast SHIPPING",
      subtitle: "From All around the world",
    },
    {
      icon: ShoppingCart,
      title: "Order Online",
      subtitle: "From any where",
    },
    {
      icon: Headphones,
      title: "24/7 SUPPORT",
      subtitle: "Unlimited Support",
    },
    {
      icon: LaptopMinimalCheck,
      title: "100% SAFE",
      subtitle: "View our benefits",
    },
    {
      icon: ShoppingBag,
      title: "FREE RETURNS",
      subtitle: "Track or off orders",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-sans text-gray-900 dark:text-gray-100">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
        Contact Us
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
        We are here to answer any questions you may have about our products and
        services. Reach out to us and we&apos;ll respond as soon as we can.
      </p>

      {/* Contact Info Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Call */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <Phone className="w-8 h-8 mx-auto mb-3 text-blue-600" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            Call Us
          </h2>
          <p className="text-gray-700 dark:text-gray-300">+86 137 6081 2861</p>
          <p className="text-gray-700 dark:text-gray-300">
            Mon - Fri, 9am - 6pm
          </p>
        </div>

        {/* Email */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <Mail className="w-8 h-8 mx-auto mb-3 text-blue-600" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            Email Us
          </h2>
          <p className="text-gray-700 dark:text-gray-300 break-words">
            sales@panasonicservomotor.com
          </p>
        </div>

        {/* Visit */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <MapPin className="w-8 h-8 mx-auto mb-3 text-blue-600" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            Address
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            2304, building 4, 93# XingHai Rd
          </p>
          <p className="text-gray-700 dark:text-gray-300">Guangzhou, China</p>
        </div>

        {/* WhatsApp */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <MessageCircle className="w-8 h-8 mx-auto mb-3 text-green-600" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            WhatsApp
          </h2>
          <a
            href="https://wa.me/8613760812861"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-medium hover:underline"
          >
            Chat on WhatsApp
          </a>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            +86 137 6081 2861
          </p>
        </div>

        {/* WeChat */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <MessageSquare className="w-8 h-8 mx-auto mb-3 text-green-600" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            WeChat
          </h2>
          <Image
            src="https://sanityimages.s3.us-west-2.amazonaws.com/IMG_9423.jpeg"
            alt="WeChat QR"
            width={120}
            height={40}
            priority
            className="h-25 w-auto mx-auto block"
          />
        </div>

        {/* Telegram */}
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center shadow text-gray-900 dark:text-gray-100">
          <Send className="w-8 h-8 mx-auto mb-3 text-sky-500" />
          <h2 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
            Telegram
          </h2>
          <a
            href="https://t.me/IndustrialPartsCN"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-600 font-medium hover:underline"
          >
            Chat on Telegram
          </a>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            @IndustrialPartsCN
          </p>
        </div>
      </div>

      {/* Map Image */}
      <div className="relative w-full h-64 rounded-lg overflow-hidden">
        <Image
          src="/images/Oil-Refining-Process.webp"
          alt="Map location"
          fill
          className="object-cover"
        />
      </div>

      {/* Bottom Section */}
      <div className="bg-gray-100 dark:bg-gray-800 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {features.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <item.icon className="w-16 h-16 mb-3 text-blue-600 dark:text-blue-400" />
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}