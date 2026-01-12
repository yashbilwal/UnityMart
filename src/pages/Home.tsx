import { useState, useEffect } from 'react';
import { ArrowRight, TrendingUp, Shield, Users, Award, Heart, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Category } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomeProps {
  onNavigate: (page: string, data?: any) => void;
}

export const Home = ({ onNavigate }: HomeProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 8);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const { data: products } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .limit(6);

    const { data: cats } = await supabase
      .from('categories')
      .select('*');

    if (products) setPopularProducts(products);
    if (cats) setCategories(cats);
  };

  const slides = [
    {
      category: 'Health',
      title: 'Premium Health Solutions',
      description: 'Discover wellness with our scientifically-backed health products',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'health',
    },
    {
      category: 'Oral Care',
      title: 'Complete Oral Hygiene',
      description: 'Natural solutions for healthy teeth and fresh breath',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'oral-care',
    },
    {
      category: 'Cosmetic',
      title: 'Natural Beauty Products',
      description: 'Enhance your natural beauty with our organic cosmetics',
      image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'cosmetic',
    },
    {
      category: 'Agriculture',
      title: 'Sustainable Farming',
      description: 'Boost your crop yield with our bio-organic solutions',
      image: 'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'agriculture',
    },
    {
      category: 'Cattle Food',
      title: 'Premium Livestock Nutrition',
      description: 'Quality nutrition for healthy and productive livestock',
      image: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'cattle-food',
    },
    {
      category: 'FMCG',
      title: 'Daily Essentials',
      description: 'Fast-moving consumer goods for everyday needs',
      image: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'fmcg',
    },
    {
      category: 'Cleaning',
      title: 'Eco-Friendly Cleaning',
      description: 'Safe and effective cleaning solutions for your home',
      image: 'https://images.pexels.com/photos/4239115/pexels-photo-4239115.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'cleaning',
    },
    {
      category: 'General Wellness',
      title: 'Holistic Wellness',
      description: 'Complete wellness solutions for a healthier lifestyle',
      image: 'https://images.pexels.com/photos/3760072/pexels-photo-3760072.jpeg?auto=compress&cs=tinysrgb&w=1200',
      slug: 'general-wellness',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50" />
            </div>
            <div className="relative h-full flex items-center justify-center text-center px-4">
              <div className="max-w-3xl">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fadeIn">
                  {slide.title}
                </h1>
                <p className="text-xl text-white mb-8 animate-fadeIn">
                  {slide.description}
                </p>
                <button
                  onClick={() => onNavigate('products', { category: slide.slug })}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-green-500 w-8' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Dr. APJ Abdul Kalam"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                NONI JUICE
              </h2>
              <p className="text-xl text-gray-700 mb-4">
                A YashBiz Product - Advised by Dr. A.P.J. Abdul Kalam
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our flagship NONI Juice has been recognized for its exceptional health benefits.
                Recommended by the visionary Dr. A.P.J. Abdul Kalam, this product represents
                our commitment to quality and wellness. Experience the power of nature with
                every sip.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            About UnityMart
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            UnityMart is your trusted partner in health, wellness, and prosperity. As an authorized
            distributor of premium YashBiz products, we bring you scientifically-backed solutions
            for better living. Our mission is to make quality products accessible to everyone while
            creating opportunities for financial growth through our referral program.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            YashBiz Product Benefits
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Heart className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Natural & Safe</h3>
              <p className="text-gray-600">
                All our products are made from natural ingredients with no harmful chemicals,
                ensuring complete safety for you and your family.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Award className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Certified Quality</h3>
              <p className="text-gray-600">
                Every product is certified and tested to meet the highest quality standards,
                giving you peace of mind with every purchase.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Proven Results</h3>
              <p className="text-gray-600">
                Backed by scientific research and thousands of satisfied customers who
                have experienced real, tangible benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Join Us</h2>
            <p className="text-xl text-green-100">
              Build Your Future with UnityMart
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Flexible Income Opportunity</h3>
                <p className="text-green-100">
                  Earn at your own pace with our transparent referral program. No fixed hours,
                  no pressure - just honest earning potential.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
                <p className="text-green-100">
                  Promote products you can believe in. Our quality speaks for itself, making
                  it easier to build your network.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Comprehensive Training</h3>
                <p className="text-green-100">
                  Get all the support and training you need to succeed. We're invested in
                  your growth and success.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Community Support</h3>
                <p className="text-green-100">
                  Join a thriving community of like-minded individuals who support and
                  motivate each other.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Who Are We
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            UnityMart is more than just an e-commerce platform - we're a community dedicated to
            health, wellness, and financial empowerment.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Users className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Customer First</h3>
              <p className="text-gray-600">
                Your satisfaction and wellbeing are at the heart of everything we do.
              </p>
            </div>
            <div className="text-center">
              <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Trust & Integrity</h3>
              <p className="text-gray-600">
                We operate with complete transparency and maintain the highest ethical standards.
              </p>
            </div>
            <div className="text-center">
              <Award className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We never compromise on quality and continuously strive for excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Most Popular Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(slug) => onNavigate('product-details', { slug })}
                onBuyNow={async (productId) => {
                  await onNavigate('cart');
                }}
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('products')}
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
            >
              <span>View All Products</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <div className="grid md:grid-cols-4 gap-8 mt-12">
              <div>
                <h3 className="text-2xl font-bold mb-2">Trust</h3>
                <p className="text-green-100">Building lasting relationships based on trust</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Quality</h3>
                <p className="text-green-100">Never compromising on product excellence</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Transparency</h3>
                <p className="text-green-100">Clear and honest in all our dealings</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Growth</h3>
                <p className="text-green-100">Helping you grow personally and financially</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Experience
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                With years of experience in the health and wellness industry, we've helped
                thousands of customers improve their lives and achieve their health goals.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
                    5+
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-gray-800">Years in Business</p>
                    <p className="text-gray-600">Serving customers nationwide</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
                    50k+
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-gray-800">Happy Customers</p>
                    <p className="text-gray-600">And counting every day</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
                    100+
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-gray-800">Quality Products</p>
                    <p className="text-gray-600">Across multiple categories</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our Experience"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Trust Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Certified Products</h3>
              <p className="text-gray-600">
                All our products are certified and meet international quality standards.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Our team of experts is always ready to guide and support you.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Proven Track Record</h3>
              <p className="text-gray-600">
                Thousands of satisfied customers and successful business partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
