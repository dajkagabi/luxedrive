import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-x-12">
       

        <div className="space-y-4">
          <div className="flex items-center">
            <h2 className="text-xl font-bold">LUX<span className="text-red-600">DRIVE</span></h2>
          </div>
          <p className="text-sm text-gray-600">
            Redefining luxury car rental with unparalleled service and the world's finest vehicles.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-600 hover:text-red-600">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-600 hover:text-red-600">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-600 hover:text-red-600">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-600 hover:text-red-600">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

    
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Services</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-red-600">Luxury Car Rental</a></li>
            <li><a href="#" className="hover:text-red-600">Chauffeur Service</a></li>
            <li><a href="#" className="hover:text-red-600">Airport Transfers</a></li>
            <li><a href="#" className="hover:text-red-600">Corporate Packages</a></li>
            <li><a href="#" className="hover:text-red-600">Event Transportation</a></li>
          </ul>
        </div>

     
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Fleet</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-red-600">Supercars</a></li>
            <li><a href="#" className="hover:text-red-600">Luxury Sedans</a></li>
            <li><a href="#" className="hover:text-red-600">Grand Tourers</a></li>
            <li><a href="#" className="hover:text-red-600">Ultra Luxury</a></li>
            <li><a href="#" className="hover:text-red-600">Classic Cars</a></li>
          </ul>
        </div>

  
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <Phone className="mr-2 h-4 w-4" />
              <a href="tel:+15551234567" className="hover:text-red-600">+1 (555) 123-4567</a>
            </li>
            <li className="flex items-center">
              <Mail className="mr-2 h-4 w-4" />
              <a href="mailto:concierge@luxedrive.com" className="hover:text-red-600">concierge@luxedrive.com</a>
            </li>
            <li className="flex items-center">
              <MapPin className="mr-2 h-4 w-4" />
              <a href="#" className="hover:text-red-600">123 Luxury Lane, Beverly Hills, CA</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 border-t border-gray-300 pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
        <p>© 2025 LuxeDrive. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-red-600">Privacy Policy</a>
          <a href="#" className="hover:text-red-600">Terms of Service</a>
          <a href="#" className="hover:text-red-600">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;