export const getGallery = () =>
  JSON.parse(localStorage.getItem("gallery")) || [];

export const saveGallery = (data) =>
  localStorage.setItem("gallery", JSON.stringify(data));