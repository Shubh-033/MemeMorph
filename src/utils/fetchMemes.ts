export interface MemeTemplate {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
}

export interface ImgflipResponse {
  success: boolean;
  data: {
    memes: MemeTemplate[];
  };
}

export const fetchMemeTemplates = async (): Promise<MemeTemplate[]> => {
  try {
    const response = await fetch('https://api.imgflip.com/get_memes');
    const data: ImgflipResponse = await response.json();
    
    if (data.success) {
      // Get the top 100 most popular memes for better performance
      return data.data.memes.slice(0, 100);
    } else {
      throw new Error('Failed to fetch memes from Imgflip API');
    }
  } catch (error) {
    console.error('Error fetching memes:', error);
    // Return fallback memes if API fails
    return getFallbackMemes();
  }
};

export const getRandomMeme = async (): Promise<MemeTemplate | null> => {
  try {
    const memes = await fetchMemeTemplates();
    const randomIndex = Math.floor(Math.random() * memes.length);
    return memes[randomIndex];
  } catch (error) {
    console.error('Error getting random meme:', error);
    return null;
  }
};

// Fallback memes in case API is down
const getFallbackMemes = (): MemeTemplate[] => [
  {
    id: "181913649",
    name: "Drake Pointing",
    url: "https://i.imgflip.com/30b1gx.jpg",
    width: 1200,
    height: 1200,
    box_count: 2
  },
  {
    id: "87743020",
    name: "Two Buttons",
    url: "https://i.imgflip.com/1g8my4.jpg",
    width: 600,
    height: 908,
    box_count: 3
  },
  {
    id: "112126428",
    name: "Distracted Boyfriend",
    url: "https://i.imgflip.com/1ur9b0.jpg",
    width: 1200,
    height: 800,
    box_count: 3
  },
  {
    id: "131087935",
    name: "Running Away Balloon",
    url: "https://i.imgflip.com/26br.jpg",
    width: 761,
    height: 1024,
    box_count: 5
  },
  {
    id: "124822590",
    name: "Left Exit 12 Off Ramp",
    url: "https://i.imgflip.com/22bdq6.jpg",
    width: 804,
    height: 767,
    box_count: 3
  }
];

export { getFallbackMemes };