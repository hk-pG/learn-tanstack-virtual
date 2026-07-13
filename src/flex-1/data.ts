export const data = Array.from({ length: 1000 }, (_, index) => ({
  id: index,
  name: `Item ${index + 1}`,
  description: `This is the description for item ${index + 1}.`,
}));