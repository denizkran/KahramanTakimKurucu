// Aramada büyük/küçük harf ve I-İ-ı farkı sonucu etkilemesin:
// "ignis", "IGNIS" ve "Ignis" aynı sayılır.
export const sadelestir = (metin) => metin.replace(/[Iİı]/g, 'i').toLowerCase().trim();
