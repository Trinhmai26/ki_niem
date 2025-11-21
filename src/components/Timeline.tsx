import React from 'react';
import { Heart, Calendar, Star, Gift, Coffee, Cake, Music, Camera, Plane, BookOpen, Gamepad2, Sparkles } from 'lucide-react';

interface TimelineItem {
  id: number;
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
  isSpecial?: boolean;
}

const Timeline: React.FC = () => {
  const timelineItems: TimelineItem[] = [
    {
      id: 1,
      date: "Tháng 11/2024",
      title: "Lần đầu đi xem phim cùng nhau",
      description: "Những buổi đi CGV xem phim cùng nhau, ngại vãi cức heheh.",
      icon: <Coffee className="w-6 h-6" />,
      image: "/album/tháng 11 năm 2024.jpg"
    },
    {
      id: 2,
      date: "Tháng 12/2024",
      title: "Giáng sinh rồi  nè",
      description: "Giáng sinh đầu tiên cùng nhau! Chụp ảnh cùng  nhau, lúc đấy mặt đnag mụn ngại chụp ảnh vãi.",
      icon: <Star className="w-6 h-6" />,
      image: "/album/tháng 12 năm 2024.jpg",
      isSpecial: true
    },
    {
      id: 3,
      date: "Tháng 1/2025",
      title: "Nhiều lần đầu khác",
      description: "Lần đầu ngắm pháo hoa cùng nhau,.. chụp ảnh h đỡ ngại hơn rồi đấy",
      icon: <Camera className="w-6 h-6" />,
      image: "/album/tháng 1 năm 2025.jpg"
    },
    {
      id: 4,
      date: "Tháng 2/2025",
      title: "Đi chơi nhưng anh giận trong lòng",
      description: "lần thứ 2 đi chùa, và anh giận nhưng em k biết anh giận gì huhuu.",
      icon: <Heart className="w-6 h-6" />,
      image: "/album/tháng 2.jpg",
      isSpecial: true
    },
    {
      id: 5,
      date: "Tháng 3/2025",
      title: "Làm bánh",
      description: "lần đầu làm bánh cùng nhau nè, bánh ngon vãiiiiii.",
      icon: <Camera className="w-6 h-6" />,
      image: "/album/tháng 3.jpg"
    },
    {
      id: 6,
      date: "Tháng 4/2025",
      title: "Cùng nhau vượt qua thử thách",
      description: "anh bắt đầu đi A80, sóng gió bắt đầu rồi nè.",
      icon: <Sparkles className="w-6 h-6" />,
      image: "/album/tháng 4.jpg"
    },
    {
      id: 7,
      date: "Tháng 5/2025",
      title: "Lần đầu thăm anh",
      description: "lần đầu tiên thấy anh mặc đồ như thế này, đẹp trai vãi, mà hơi đen, nhưng iuuu.",
      icon: <Star className="w-6 h-6" />,
      image: "/album/tháng 5.jpg",
      isSpecial: true
    },
    {
      id: 8,
      date: "Tháng 6/2025",
      title: "Sinh nhật",
      description: "Sinh nhật sớm 1 ngày tại hòa lạc dia dia.",
      icon: <Heart className="w-6 h-6" />,
      image: "/album/tháng 6.jpg"
    },
    {
      id: 9,
      date: "Tháng 7/2025",
      title: "Tiếp tục đi thăm anh ",
      description: "Đen kinh khủng, hong mún chụp hình lun é. có mỗi tấm này heheh.",
      icon: <Camera className="w-6 h-6" />,
      image: "/album/tháng 7.jpg"
    },
    {
      id: 10,
      date: "Tháng 8/2025",
      title: "Vẫn thăm",
      description: "em đẹp gái còn anh xấu.",
      icon: <BookOpen className="w-6 h-6" />,
      image: "/album/tháng 8.jpg"
    },
    {
      id: 11,
      date: "Tháng 9/2025",
      title: "Hoàn thành nhiệm vụ Tổ Quốc",
      description: "đã quá đi, yêu yêu.",
      icon: <Camera className="w-6 h-6" />,
      image: "/album/tháng 9.jpg"
    },
    {
      id: 12,
      date: "Tháng 10/2025",
      title: "kỉ niệm 1 năm sớm",
      description: "photobooth hong người đẹp.",
      icon: <Heart className="w-6 h-6" />,
      image: "/album/tháng 10.jpg",
      isSpecial: true
    },
    {
      id: 13,
      date: "Tháng 11/2025",
      title: "z là 1 năm bám nhau",
      description: "Một năm đã trôi qua và tình yêu của chúng ta vẫn mỗi ngày một sâu đậm hơn. có nhiều lần đầu, và em mong chúng ta còn iu nhiều lần đầu nữa nhé anh yêu ơi.",
      icon: <Gift className="w-6 h-6" />,
      image: "/album/tháng 11 năm 2025.jpg",
      isSpecial: true
    }
  ];

  return (
    <section className="py-20 bg-pink-bg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">
            Hành trình yêu thương
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Những khoảnh khắc đáng nhớ trong câu chuyện tình yêu mà em kể về chúng ta
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-pink-300 rounded-full"></div>

          <div className="space-y-12">
            {timelineItems.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 ${
                  item.isSpecial ? 'w-6 h-6 bg-pink-500' : 'w-4 h-4 bg-pink-400'
                } rounded-full border-4 border-white shadow-pink flex items-center justify-center z-10`}>
                  {item.isSpecial && (
                    <Heart className="w-3 h-3 text-white" fill="currentColor" />
                  )}
                </div>

                {/* Content card */}
                <div className={`w-full md:w-5/12 ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}>
                  <div className={`bg-white rounded-2xl shadow-pink-md p-6 hover:shadow-pink transform hover:-translate-y-2 transition-all duration-300 ${
                    item.isSpecial ? 'border-2 border-pink-300' : ''
                  }`}>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
                        {item.icon}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-pink-500" />
                          <span className="text-pink-600 font-medium">{item.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mt-1">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {item.image && (
                      <div className="mb-4 rounded-xl overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <p className="text-gray-700 leading-relaxed">
                      {item.description}
                    </p>

                    {item.isSpecial && (
                      <div className="mt-4 flex justify-center">
                        <Heart className="w-6 h-6 text-pink-500 animate-heart-pulse" fill="currentColor" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;