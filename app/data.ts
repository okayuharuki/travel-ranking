export type Destination = {
  id: number;
  name: string;
  description: string;
  likes: number;
  image: string;
};

export const initialDestinations: Destination[] = [
  {
    id: 1,
    name: "ハワイ",
    description: "青い海と白い砂浜！",
    likes: 0,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
  },
  // {
  //   id: 2,
  //   name: "京都",
  //   description: "歴史を感じる古都。",
  //   likes: 0,
  //   image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
  // },
  // {
  //   id: 3,
  //   name: "パリ",
  //   description: "芸術と花の都。",
  //   likes: 0,
  //   image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
  // },
];
