type Project = {
  id: number;
  title: string;
  category: "development" | "design" | "photography";
  image: string;
};

export const allProjects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "development",
    image: "/web1.png",
  },
  {
    id: 2,
    title: "Modern Brand Identity",
    category: "design",
    image: "/design1.png",
  },
  {
    id: 3,
    title: "Portrait Shoot",
    category: "photography",
    image: "/efe1.jpeg",
  },
  {
    id: 4,
    title: "Landing Page",
    category: "development",
    image: "/web2.png",
  },
  {
    id: 5,
    title: "Portrait Shoot",
    category: "photography",
    image: "/efe2.jpeg",
  },
  //   {
  //     id: 6,
  //     title: "Met Gala Coverage",
  //     category: "photography",
  //     image: "/photo-1.jpg",
  //   },
  //   {
  //     id: 7,
  //     title: "Product Series",
  //     category: "photography",
  //     image: "/photo-1.jpg",
  //   },
  //   {
  //     id: 8,
  //     title: "Studio Portraits",
  //     category: "photography",
  //     image: "/photo-1.jpg",
  //   },
  {
    id: 9,
    title: "Real Estate Platform",
    category: "development",
    image: "/luxepath.png",
  },
  {
    id: 10,
    title: "Anime Rankiing Website",
    category: "development",
    image: "/anime.png",
  },
];
