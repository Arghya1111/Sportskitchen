import React, { useState } from 'react';
import { Play, Star, Quote } from 'lucide-react';

interface TestimonialVideo {
  id: string;
  name: string;
  sport: string;
  achievement: string;
  thumbnail: string;
  videoUrl: string;
  quote: string;
  rating: number;
  location: string;
}

const testimonialVideos: TestimonialVideo[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    sport: 'Marathon Runner',
    achievement: 'Boston Marathon Qualifier',
    thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    quote: 'Sports Kitchen transformed my endurance training. The pre-race meals gave me the energy I needed to qualify for Boston!',
    rating: 5,
    location: 'Mumbai, India'
  },
  {
    id: '2',
    name: 'Arjun Patel',
    sport: 'Powerlifter',
    achievement: 'National Champion',
    thumbnail: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    quote: 'The high-protein meals helped me gain 15kg of lean muscle. Perfect macros every time!',
    rating: 5,
    location: 'Delhi, India'
  },
  {
    id: '3',
    name: 'Sneha Reddy',
    sport: 'CrossFit Athlete',
    achievement: 'Regional Competitor',
    thumbnail: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    quote: 'Recovery meals are game-changers. I can train harder and recover faster than ever before.',
    rating: 5,
    location: 'Bangalore, India'
  }
];

const TestimonialVideos: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<TestimonialVideo | null>(null);

  const openVideoModal = (video: TestimonialVideo) => {
    setSelectedVideo(video);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Athletes Love Sports Kitchen
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from real athletes who've transformed their performance with our nutrition platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialVideos.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => openVideoModal(testimonial)}
            >
              <div className="relative">
                <img 
                  src={testimonial.thumbnail} 
                  alt={testimonial.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-blue-600 ml-1" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Success Story
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
                    <p className="text-blue-600 font-medium">{testimonial.sport}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-orange-800 mb-1">Achievement</p>
                  <p className="text-orange-700">{testimonial.achievement}</p>
                </div>
                
                <div className="relative">
                  <Quote className="w-6 h-6 text-gray-300 absolute -top-2 -left-1" />
                  <p className="text-gray-600 italic pl-4">{testimonial.quote}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
            <div className="relative w-full max-w-4xl mx-4">
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="relative">
                  <video
                    className="w-full h-64 md:h-96 object-cover"
                    controls
                    autoPlay
                   loop
                    poster={selectedVideo.thumbnail}
                  >
                    <source src={selectedVideo.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{selectedVideo.name}</h3>
                      <p className="text-blue-600 font-medium text-lg">{selectedVideo.sport}</p>
                      <p className="text-gray-500">{selectedVideo.location}</p>
                    </div>
                    <div className="flex items-center">
                      {[...Array(selectedVideo.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-4 mb-4">
                    <p className="text-sm font-medium text-orange-800 mb-2">Achievement</p>
                    <p className="text-orange-700 font-medium">{selectedVideo.achievement}</p>
                  </div>
                  
                  <div className="relative">
                    <Quote className="w-8 h-8 text-gray-300 absolute -top-2 -left-2" />
                    <p className="text-gray-700 text-lg italic pl-6 leading-relaxed">{selectedVideo.quote}</p>
                  </div>
                </div>
              </div>
              
              <button
                onClick={closeVideoModal}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialVideos;
