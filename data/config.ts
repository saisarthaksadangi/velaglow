// EDIT: your business details (all placeholders until you fill them)
export const site = {
  whatsapp: "919938723450", // country code + number, no + or spaces
  email: "velaglow.in@gmail.com",
  instagram: "https://www.instagram.com/vela.glow_/",
  announcements: ["Discover the art of fragrance", "Thoughtful gifting, beautifully scented"],
};
export const wa = (t: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;
