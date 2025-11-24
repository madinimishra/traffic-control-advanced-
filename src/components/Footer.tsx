import { Brain, Mail, MapPin, Phone } from 'lucide-react';
import { Separator } from './ui/separator';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 rounded-3xl p-8 md:p-12 mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-semibold text-white text-lg">TrafficAI</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Intelligent traffic signal control powered by multi-agent reinforcement learning.
          </p>
        </div>

        {/* Product */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold">Product</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Use Cases</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Research</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-500" />
              <span>info@trafficai.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-500" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-slate-500 mt-0.5" />
              <span>San Francisco, CA</span>
            </li>
          </ul>
        </div>
      </div>

      <Separator className="bg-slate-800 mb-6" />

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>&copy; 2025 TrafficAI. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
        </div>
      </div>
    </footer>
  );
}
