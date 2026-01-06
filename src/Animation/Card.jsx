import { FocusCards } from "@/components/ui/focus-cards";

export default function Focus() {
  const cards = [
    {
      title: "Website Development",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/Elevate With Tech Solutions! (1).jpg",
    },
    {
      title: "Valley of life",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/Brillio’s Hi-Tech Consulting That Drives Innovation.jpg",
    },
    {
      title: "Sala behta hi jayega",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/Top 5 Custom Software Development Companies in New York.jpg",
    },
    {
      title: "Camping is for pros",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/download (7).jpg",
    },
    {
      title: "The road not taken",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/download (8).jpg",
    },
    {
      title: "The First Rule",
      des:"Unique, simple, fast, and SEO friendly digital homes.",
      tag:["Business & Corporate","Startup & MVP","E-commerce","Landing Pages"],
      src: "public/TechIMG/how to create a website with wordpress.jpg",
    },
  ];

  return <FocusCards cards={cards} />;
}
