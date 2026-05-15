const images = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  src: `/images/${i + 1}.jpg`,
}));

export default images;