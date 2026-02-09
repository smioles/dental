
import React from 'react';

const ARTICLES = [
  {
    id: '1',
    title: 'The Truth About Gum Disease: Prevention and Care',
    excerpt: 'Gum disease is more than just bleeding gums. Learn why early detection is critical for your overall health.',
    content: '...',
    category: 'Oral Health',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/gum/400/250'
  },
  {
    id: '2',
    title: 'Brushing and Flossing: Are You Doing It Right?',
    excerpt: 'Most people spend less than 45 seconds brushing. We show you the proper technique for a 2-minute clean.',
    content: '...',
    category: 'Hygiene',
    readTime: '3 min read',
    image: 'https://picsum.photos/seed/brush/400/250'
  },
  {
    id: '3',
    title: 'Children\'s First Visit: Setting the Stage for Life',
    excerpt: 'Tips on how to prepare your child for their first dental appointment and keep it a positive experience.',
    content: '...',
    category: 'Pediatrics',
    readTime: '4 min read',
    image: 'https://picsum.photos/seed/child/400/250'
  },
  {
    id: '4',
    title: 'Is Professional Whitening Better Than DIY Kits?',
    excerpt: 'A clinical look at why professional treatment offers safer, faster, and longer-lasting results.',
    content: '...',
    category: 'Cosmetic',
    readTime: '6 min read',
    image: 'https://picsum.photos/seed/white/400/250'
  }
];

const Education = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-100 pb-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Education</h1>
            <p className="text-slate-600">
              Knowledge is the best tool for a healthy smile. Explore our collection of articles written by our clinical experts.
            </p>
          </div>
          <div className="mt-8 md:mt-0 flex space-x-2">
            <button className="bg-cyan-50 text-cyan-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-cyan-100">All Topics</button>
            <button className="text-slate-500 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-50">Prevention</button>
            <button className="text-slate-500 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-50">Kids</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {ARTICLES.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl mb-6">
                <img 
                  src={article.image} 
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  alt={article.title}
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-cyan-600">
                  {article.category}
                </div>
              </div>
              <div className="flex items-center text-slate-400 text-xs mb-3 space-x-3">
                <span className="flex items-center"><i className="far fa-clock mr-1"></i> {article.readTime}</span>
                <span>•</span>
                <span>By Dr. Sarah Belleville</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <button className="text-cyan-600 font-bold text-sm flex items-center">
                Read Article <i className="fas fa-chevron-right ml-2 text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4">Subscribe to Oral Health Tips</h3>
            <p className="text-slate-500">Get the latest dental advice and clinic updates delivered to your inbox once a month.</p>
          </div>
          <div className="flex w-full md:w-auto space-x-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 md:w-64 px-6 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/20" 
            />
            <button className="bg-cyan-600 text-white px-8 py-3 rounded-full font-bold hover:bg-cyan-700 transition-all">
              Join
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
