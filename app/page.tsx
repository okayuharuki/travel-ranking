"use client";

import { useState } from "react";
import Link from "next/link";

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

  // ▼▼▼ ★魂を入れたポイント1：入力された「文字」を記憶する専用の箱を作る ▼▼▼
  const [newName, setNewName] = useState("");

  const handleLike = (id: number) => {
    const updatedDestinations = destinations.map((dest) => {
      if (dest.id === id) {
        return { ...dest, likes: dest.likes + 1 };
      }
      return dest;
    });
    updatedDestinations.sort((a, b) => b.likes - a.likes);
    // 画面のリストを更新！
    setDestinations(updatedDestinations);
    // いいねが反映された最新リストを金庫にしまう！
    localStorage.setItem("travel_data", JSON.stringify(updatedDestinations));
  };

  // ▼▼▼ ★魂を入れたポイント2：「追加する！」ボタンが押された時の動き ▼▼▼
  const handleAdd = () => {
    // もし空っぽのままボタンが押されたら、何もしないでストップ！
    if (newName === "") return;

    // 「今入力した国の名前（newName）」を、「saishin_kuni」というラベルを貼って金庫にしまう！
    // localStorage.setItem("saishin_kuni", newName);

    // 新しい旅先のデータを作る
    const newDestination: Destination = {
      id: destinations.length + 1, // 今ある数の +1 を新しいIDにする（4番目なら「4」）
      name: newName, // 入力された文字を名前にする！
      description: "新しい旅先候補です！", // 今は固定の文字にしておきます
      likes: 0, // 新しい国なので、いいねは0からスタート
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
    };

    const updatedDestinations = [...destinations, newDestination];

    // 今までのリスト（destinations）と、新しい旅先（newDestination）を合体！
    setDestinations(updatedDestinations);

    localStorage.setItem("travel_data", JSON.stringify(updatedDestinations));

    setNewName("");
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">🌍 旅のベストランキング</h1>

      <div className="max-w-4xl mx-auto mb-10 bg-white p-6 rounded-2xl shadow-md flex gap-4 items-center">
        {/* 入力する場所（input） */}
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="行きたい国や場所を入力..."
          className="flex-1 border-2 border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
        />

        <button
          onClick={handleAdd}
          className="bg-orange-500 text-white font-bold px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          追加
        </button>

        <button
          onClick={() => alert(localStorage.getItem("saishin_kuni"))}
          className="bg-gray-500 text-white font-bold px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
        >
          金庫を確認
        </button>
      </div>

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

              <Link
                href={`/${destination.id}`}
                className="text-blue-500 text-sm font-bold mt-2 inline-block hover:underline"
              >
                詳細を見る ≫
              </Link>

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
