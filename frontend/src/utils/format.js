export const formatPrice = (priceVan, priceKD) => {
    const parts = [];
    
    if (priceVan !== undefined && priceVan !== null && priceVan !== '') {
        const v = Number(priceVan);
        if (v >= 1000) {
            parts.push(`${v / 1000} kv`);
        } else {
            parts.push(`${v} vạn`);
        }
    }
    
    if (priceKD !== undefined && priceKD !== null && priceKD !== '') {
        const kd = Number(priceKD);
        if (kd >= 10000) {
            parts.push(`${kd / 10000} vạn kd`);
        } else {
            parts.push(`${kd} kd`);
        }
    }
    
    return parts.join(' hoặc ') || 'Liên hệ';
};
