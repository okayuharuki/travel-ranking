"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";

const destinations = [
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
];

export default function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  // URLの小包から「数字（ID）」を取り出す！
  const unwrappedParams = use(params);
  const targetId = Number(unwrappedParams.id);

  // 辞書を「書き換え可能な箱（State）」に変更！最初は今まで通りの固定辞書を入れておく
  const [allDestination, setAllDestination] = useState(destinations);

  //  画面が開いた瞬間に、金庫（localStorage）を開ける！
  useEffect(() => {
    // 金庫から "travel_data" を取り出す
    const savedData = localStorage.getItem("travel_data");

    if (savedData) {
      // もし金庫に最新データがあったら、箱の中身を「金庫の最新リスト」に丸ごと入れ替える！
      setAllDestination(JSON.parse(savedData));
    }
  }, []);

  // 古い固定の「destinations」ではなく、新しい箱「allDestination」から探す！
  const destination = allDestination.find((dest) => dest.id === targetId);

  // もし変なURLが入力されて、データが見つからなかった時はここでストップ
  if (!destination) {
    return <div className="text-center mt-20 text-2xl font-bold">😢 ページが見つかりません</div>;
  }

  // 見つけ出したデータを、さっきの手書きだった場所に流し込む！
  return (
    <div className="p-8 max-w-2xl mx-auto mt-10">
      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
        <img src={destination.image} alt={destination.name} className="w-full h-64 object-cover" />

        <div className="p-8">
          {/* ▼ 手書きの文字 ▼ */}
          <h1 className="text-4xl font-bold mb-4">{destination.name}</h1>
          <p className="text-gray-600 text-lg mb-8">{destination.description}</p>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">{destination.likes} 👍</span>

            <Link
              href="/"
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors"
            >
              ← ランキングに戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
