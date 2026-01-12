import { Users, TrendingUp, Gift, Target, Phone, Mail, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface EarnWithUsProps {
  onNavigate: (page: string) => void;
}

export const EarnWithUs = ({ onNavigate }: EarnWithUsProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('enquiries').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          type: 'earning',
          status: 'new',
        },
      ]);

      if (error) throw error;

      alert('Thank you for your interest! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      alert('Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Start Your Earning Journey with UnityMart
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Join thousands of successful entrepreneurs building their financial freedom through
            our transparent referral program
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            How to Join
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-green-600">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Register</h3>
              <p className="text-gray-600">
                Fill out the enquiry form below or contact us directly
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-blue-600">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Get Verified</h3>
              <p className="text-gray-600">
                Our team will verify your details and onboard you
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-green-600">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Learn</h3>
              <p className="text-gray-600">
                Receive comprehensive training and marketing materials
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-blue-600">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Start Earning</h3>
              <p className="text-gray-600">
                Begin referring and watch your income grow
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Who Can Join
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Students</h3>
              <p className="text-gray-600">
                Earn while you learn. Perfect for managing your expenses
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Homemakers</h3>
              <p className="text-gray-600">
                Work from home with flexible hours that suit your schedule
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Professionals</h3>
              <p className="text-gray-600">
                Build a secondary income stream alongside your career
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Entrepreneurs</h3>
              <p className="text-gray-600">
                Scale your business with our proven model
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Our Business Plan
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            A transparent and rewarding compensation structure designed to help you succeed
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl">
              <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Referral Income</h3>
              <p className="text-gray-600 mb-4">
                Earn attractive commissions on every product purchased through your referral
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Direct referral bonus</li>
                <li>• Team performance bonus</li>
                <li>• Monthly incentives</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-xl">
              <Gift className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">PV System</h3>
              <p className="text-gray-600 mb-4">
                Earn points on purchases that convert to real rewards and benefits
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• 1 PV = ₹1 product value</li>
                <li>• Accumulate and redeem</li>
                <li>• Bonus PV on targets</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl">
              <Target className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Growth Rewards</h3>
              <p className="text-gray-600 mb-4">
                Achieve milestones and unlock additional benefits and rewards
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Leadership bonuses</li>
                <li>• Recognition awards</li>
                <li>• International trips</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <h4 className="font-semibold text-gray-800 mb-2">Important Note</h4>
            <p className="text-gray-700">
              Our business model is built on genuine product value and customer satisfaction. We
              believe in sustainable growth through quality products and ethical business
              practices. Your success is directly tied to helping others discover products that
              genuinely improve their lives.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Ready to Start Your Journey?
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Us Directly</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <a href="tel:+919876543210" className="text-green-100 hover:text-white">
                      +91 98765 43210
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href="mailto:earn@unitymart.com" className="text-green-100 hover:text-white">
                      earn@unitymart.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MessageSquare className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-100 hover:text-white"
                    >
                      Chat with us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 text-gray-800">
              <h3 className="text-2xl font-semibold mb-4">Send Enquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:bg-gray-400"
                >
                  {loading ? 'Sending...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
