(() => {
  function compress(file, maxDimension) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Não foi possível abrir essa imagem. Escolha outro arquivo."));
      };
      image.onload = () => {
        try {
          if (!image.naturalWidth || !image.naturalHeight
              || image.naturalWidth * image.naturalHeight > 40000000) {
            throw new Error("A imagem tem dimensões muito grandes para esta prévia.");
          }
          const baseScale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Não foi possível otimizar essa imagem neste navegador.");
          for (let reduction = 1; reduction >= 0.2; reduction *= 0.75) {
            canvas.width = Math.max(1, Math.round(image.naturalWidth * baseScale * reduction));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * baseScale * reduction));
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            for (const quality of [0.82, 0.68, 0.54, 0.4]) {
              const optimized = canvas.toDataURL("image/jpeg", quality);
              if (optimized.length <= 650 * 1024) {
                resolve(optimized);
                return;
              }
            }
          }
          throw new Error("Não foi possível reduzir a imagem o suficiente para salvá-la nesta sessão.");
        } catch (error) {
          reject(error);
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      };
      image.src = objectUrl;
    });
  }
  window.AtelieImages = Object.freeze({ compress });
})();
