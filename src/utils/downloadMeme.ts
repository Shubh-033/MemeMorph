import html2canvas from 'html2canvas';

export const downloadMemeAsImage = async (
  canvasElement: HTMLCanvasElement,
  filename: string = 'meme',
  format: 'png' | 'jpeg' = 'png'
): Promise<void> => {
  try {
    // Create a temporary container for better rendering
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    container.style.background = 'white';
    container.appendChild(canvasElement.cloneNode(true) as HTMLCanvasElement);
    document.body.appendChild(container);

    const canvas = await html2canvas(container, {
      backgroundColor: '#ffffff',
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true,
    });

    // Clean up temporary container
    document.body.removeChild(container);

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}.${format}`;
        link.click();
        URL.revokeObjectURL(url);
      }
    }, `image/${format}`, format === 'jpeg' ? 0.9 : 1);

  } catch (error) {
    console.error('Error downloading meme:', error);
    throw new Error('Failed to download meme. Please try again.');
  }
};

export const downloadCanvasDirectly = (
  canvas: HTMLCanvasElement,
  filename: string = 'meme',
  format: 'png' | 'jpeg' = 'png'
): void => {
  try {
    const link = document.createElement('a');
    link.href = canvas.toDataURL(`image/${format}`, format === 'jpeg' ? 0.9 : 1);
    link.download = `${filename}.${format}`;
    link.click();
  } catch (error) {
    console.error('Error downloading canvas:', error);
    throw new Error('Failed to download meme. Please try again.');
  }
};