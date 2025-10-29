import React from "react";
import { GlobalOutlined, TwitterOutlined, InstagramOutlined } from "@ant-design/icons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800 shadow-inner">
      <div className="px-6 py-6 flex items-center justify-between text-white">
        {/* Social Icons */}
        <div className="flex gap-6 text-xl">
          <a href="#" className="hover:text-gray-100 transition-colors" aria-label="Website">
            <GlobalOutlined />
          </a>
          <a href="#" className="hover:text-gray-100 transition-colors" aria-label="Twitter">
            <TwitterOutlined />
          </a>
          <a href="#" className="hover:text-gray-100 transition-colors" aria-label="Instagram">
            <InstagramOutlined />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} MyWebsite | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
