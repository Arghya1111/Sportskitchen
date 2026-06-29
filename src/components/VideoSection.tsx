import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Volume1 } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  category: 'nutrition' | 'workout' | 'cooking' | 'testimonial';
}

const videos: Video[] = [
  {
    id: '1',
    title: 'Pre-Workout Nutrition Guide',
    description: 'Learn what to eat before training for maximum performance',
    thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '3:45',
    category: 'nutrition'
  },
  {
    id: '2',
    title: 'Post-Workout Recovery Meals',
    description: 'Optimize your recovery with the right nutrition timing',
    thumbnail: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    duration: '4:20',
    category: 'nutrition'
  },
  {
    id: '3',
    title: 'Behind the Kitchen: Meal Prep',
    description: 'See how our chefs prepare your performance meals',
    thumbnail: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '5:15',
    category: 'cooking'
  },
  {
    id: '4',
    title: 'Athlete Success Story',
    description: 'How Sports Kitchen transformed my performance - Priya Sharma',
    thumbnail: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    duration: '2:30',
    category: 'testimonial'
  },
  {
    id: '5',
    title: 'Macro Counting Made Simple',
    description: 'Master the art of tracking your nutrition goals',
    thumbnail: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '6:10',
    category: 'nutrition'
  },
  {
    id: '6',
    title: 'High-Intensity Training Fuel',
    description: 'What to eat for explosive workout performance',
    thumbnail: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    duration: '4:45',
    category: 'workout'
  }
];

const VideoSection: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Videos', color: 'bg-gray-100 text-gray-700' },
    { id: 'nutrition', label: 'Nutrition', color: 'bg-blue-100 text-blue-700' },
    { id: 'workout', label: 'Workout', color: 'bg-green-100 text-green-700' },
    { id: 'cooking', label: 'Kitchen', color: 'bg-orange-100 text-orange-700' },
    { id: 'testimonial', label: 'Success Stories', color: 'bg-purple-100 text-purple-700' }
  ];

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const openVideoModal = (video: Video) => {
    setSelectedVideo(video);
    setIsPlaying(true); // Autoplay on open
  };

  useEffect(() => {
    if (selectedVideo && videoRef.current) {
      videoRef.current.play().catch(e => console.error("Autoplay failed", e));
    }
  }, [selectedVideo]);

  const closeVideoModal = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      if (!videoRef.current.muted && videoRef.current.volume === 0) {
        videoRef.current.volume = 0.5;
        setVolume(0.5);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newVolume = parseFloat(e.target.value);
      videoRef.current.volume = newVolume;
      videoRef.current.muted = newVolume === 0;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const newTime = (parseFloat(e.target.value) / 100) * duration;
      videoRef.current.currentTime = newTime;
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const toggleFullScreen = () => {
    if (!videoContainerRef.current) return;

    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds < 0) {
      return '00:00';
    }
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      setShowControls(false);
    }, 3000);
  };

  const handleMouseLeave = () => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    setShowControls(false);
  };

  const currentTime = videoRef.current?.currentTime || 0;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Learn from the Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover nutrition secrets, cooking techniques, and success stories from athletes who fuel their performance with Sports Kitchen
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2 bg-white rounded-lg p-2 shadow-sm border">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? category.color + ' shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => openVideoModal(video)}
            >
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-blue-600 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                  {video.duration}
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    video.category === 'nutrition' ? 'bg-blue-100 text-blue-700' :
                    video.category === 'workout' ? 'bg-green-100 text-green-700' :
                    video.category === 'cooking' ? 'bg-orange-100 text-orange-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                <p className="text-gray-600 leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
            <div ref={videoContainerRef} className="relative w-full max-w-4xl mx-4 bg-black rounded-2xl" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="relative">
                  <video
                    ref={videoRef}
                    className="w-full h-64 md:h-96 object-cover"
                    poster={selectedVideo.thumbnail}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onVolumeChange={() => {
                      if (videoRef.current) {
                        setVolume(videoRef.current.volume);
                        setIsMuted(videoRef.current.muted || videoRef.current.volume === 0);
                      }
                    }}
                    loop
                  >
                    <source src={selectedVideo.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Video Controls */}
                  <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 ${showControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                    {/* Progress Bar */}
                    <div className="flex items-center space-x-2">
                      <span className="text-white text-xs font-mono">{formatTime(currentTime)}</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleProgressChange}
                        className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-orange-500"
                      />
                      <span className="text-white text-xs font-mono">{formatTime(duration)}</span>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-4">
                        <button onClick={togglePlay} className="text-white p-2">
                          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                        </button>
                        <div className="flex items-center space-x-2 group">
                          <button onClick={toggleMute} className="text-white p-2">
                            {isMuted ? <VolumeX className="w-6 h-6" /> : volume > 0.5 ? <Volume2 className="w-6 h-6" /> : <Volume1 className="w-6 h-6" />}
                          </button>
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={volume}
                            onChange={handleVolumeChange}
                            className="w-0 group-hover:w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white transition-all duration-300"
                          />
                        </div>
                      </div>
                      <button onClick={toggleFullScreen} className="text-white p-2">
                        <Maximize className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedVideo.title}</h3>
                  <p className="text-gray-600 mb-4">{selectedVideo.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedVideo.category === 'nutrition' ? 'bg-blue-100 text-blue-700' :
                      selectedVideo.category === 'workout' ? 'bg-green-100 text-green-700' :
                      selectedVideo.category === 'cooking' ? 'bg-orange-100 text-orange-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {selectedVideo.category.charAt(0).toUpperCase() + selectedVideo.category.slice(1)}
                    </span>
                    <span className="text-gray-500 text-sm">{selectedVideo.duration}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={closeVideoModal}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors z-10"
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

export default VideoSection;