"use client";

import { useState } from "react";

type Destination = {
  id: number;
  name: string;
  description: string;
  likes: number;
  image: string;
};

export default function TravelRanking() {
  const [destinations, setDestinations] = useState<Destination[]>([
    {
      id: 1,
      name: "ハワイ",
      description: "青い海と白い砂浜！",
      likes: 10,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
    },
    {
      id: 2,
      name: "京都",
      description: "歴史を感じる古都。",
      likes: 8,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    },
    {
      id: 3,
      name: "パリ",
      description: "芸術と花の都。",
      likes: 5,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    },
  ]);

  // ▼▼▼ ★追加ポイント1：いいね！を押したときの裏側の動き ▼▼▼
  const handleLike = (id: number) => {
    // ① 押されたカードを探して、「いいね数」を +1 する（ToDoのチェックと同じ仕組み！）
    const updatedDestinations = destinations.map((destination) => {
      if (destination.id === id) {
        return { ...destination, likes: destination.likes + 1 };
      }
      return destination;
    });

    // ② いいねが多い順（降順）に並べ替える！
    // （b のいいね数 から a のいいね数 を引くことで、大きい数字が上に来るルールになります）
    updatedDestinations.sort((a, b) => b.likes - a.likes);

    // ③ 並べ替えた結果を、画面に反映させる！
    setDestinations(updatedDestinations);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">🌍 旅のベストランキング</h1>

      {/* カードを並べるための大きな箱 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* 3. map（コンベア）を使って、箱の中身を自動でカードにする！ */}
        {destinations.map((destination) => (
          <div key={destination.id} className="bg-white rounded-2xl overflow-hidden shadow-lg flex">
            <div className="w-1/3 bg-gray-300 relative">
              <img src={destination.image} alt={destination.name} className="object-cover w-full h-full" />
            </div>
            <div className="p-4 flex-1">
              <h2 className="text-xl font-bold">{destination.name}</h2>
              <p className="text-gray-500 text-sm mt-1">{destination.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-blue-600">{destination.likes} 👍</span>
                <button
                  onClick={() => handleLike(destination.id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm"
                >
                  いいね！
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
