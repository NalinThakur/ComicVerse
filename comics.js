// MangaVerse Hub - Static Manga Data
const comicsData = [
  {
    id: 'M001',
    title: 'Demon Slayer: Kimetsu no Yaiba Vol. 1',
    publisher: 'Shueisha',
    character: 'Tanjiro Kamado',
    genre: 'Shonen',
    price: 6.99,
    releaseDate: '2024-01-05',
    coverImage: 'image.jpg',   // ✅ Updated here
    synopsis: 'Tanjiro joins the Demon Slayer Corps to find a cure for Nezuko and vanquish the demon who destroyed his family.',
    creators: {
      writer: 'Koyoharu Gotouge',
      artist: 'Koyoharu Gotouge',
      colorist: 'Shueisha Digital Team'
    },
    featured: true,
    newRelease: true
  },
  {
    id: 'M002',
    title: 'Jujutsu Kaisen Vol. 20',
    publisher: 'Shueisha',
    character: 'Yuji Itadori',
    genre: 'Dark Fantasy',
    price: 7.99,
    releaseDate: '2024-02-12',
    coverImage: 'image2.jpg',
    synopsis: 'Yuji and Megumi enter the Culling Game to free their friends and put an end to Kenjaku\'s twisted plan.',
    creators: {
      writer: 'Gege Akutami',
      artist: 'Gege Akutami',
      colorist: 'Jump Comics Studio'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M003',
    title: 'Chainsaw Man Vol. 13',
    publisher: 'Shueisha',
    character: 'Denji',
    genre: 'Horror',
    price: 7.49,
    releaseDate: '2024-03-01',
    coverImage: 'image3.jpg',
    synopsis: 'Denji\'s life as Chainsaw Man spirals when devils worldwide put a bounty on his heart.',
    creators: {
      writer: 'Tatsuki Fujimoto',
      artist: 'Tatsuki Fujimoto',
      colorist: 'Jump Comics Studio'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M004',
    title: 'One Piece Vol. 105',
    publisher: 'Shueisha',
    character: 'Monkey D. Luffy',
    genre: 'Adventure',
    price: 9.99,
    releaseDate: '2024-02-20',
    coverImage: 'image4.jpg',
    synopsis: 'The Straw Hats push deeper into the mysteries of Egghead Island while the world reacts to Luffy\'s new title.',
    creators: {
      writer: 'Eiichiro Oda',
      artist: 'Eiichiro Oda',
      colorist: 'Toei Digital Arts'
    },
    featured: true,
    newRelease: true
  },
  {
    id: 'M005',
    title: 'Attack on Titan: The Final Season Vol. 35',
    publisher: 'Kodansha',
    character: 'Eren Yeager',
    genre: 'Seinen',
    price: 11.99,
    releaseDate: '2024-03-18',
    coverImage: 'image5.jpg',
    synopsis: 'Mikasa and Armin confront the weight of Eren\'s choices as the fate of the world hangs in the balance.',
    creators: {
      writer: 'Hajime Isayama',
      artist: 'Hajime Isayama',
      colorist: 'MAPPA Print Team'
    },
    featured: true,
    newRelease: true
  },
  {
    id: 'M006',
    title: 'Blue Lock Vol. 12',
    publisher: 'Kodansha',
    character: 'Yoichi Isagi',
    genre: 'Sports',
    price: 9.49,
    releaseDate: '2024-04-08',
    coverImage: 'image6.jpg',
    synopsis: 'The top strikers face off in the intense Second Selection as Isagi crafts his own metamorphosis.',
    creators: {
      writer: 'Muneyuki Kaneshiro',
      artist: 'Yusuke Nomura',
      colorist: 'Kodansha Digital Lab'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M007',
    title: 'Vinland Saga Deluxe Edition Vol. 1',
    publisher: 'Kodansha',
    character: 'Thorfinn',
    genre: 'Historical',
    price: 19.99,
    releaseDate: '2024-02-25',
    coverImage: 'image7.jpg',
    synopsis: 'A prestige hardcover retelling Thorfinn\'s quest for vengeance and redemption during the Viking era.',
    creators: {
      writer: 'Makoto Yukimura',
      artist: 'Makoto Yukimura',
      colorist: 'Kodansha Special Editions'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M008',
    title: 'Sailor Moon Eternal Edition Vol. 11',
    publisher: 'Kodansha',
    character: 'Usagi Tsukino',
    genre: 'Magical Girl',
    price: 24.99,
    releaseDate: '2024-05-12',
    coverImage: 'image8.jpg',
    synopsis: 'The Sailor Guardians travel through time to protect the future of Crystal Tokyo with stunning remastered art.',
    creators: {
      writer: 'Naoko Takeuchi',
      artist: 'Naoko Takeuchi',
      colorist: 'Kodansha Restoration Team'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M009',
    title: 'Frieren: Beyond Journey\'s End Vol. 11',
    publisher: 'Shogakukan',
    character: 'Frieren',
    genre: 'Fantasy',
    price: 10.99,
    releaseDate: '2024-03-30',
    coverImage: 'image9.jpg',
    synopsis: 'Frieren reflects on the meaning of time as she continues her pilgrimage with Fern and Stark.',
    creators: {
      writer: 'Kanehito Yamada',
      artist: 'Tsukasa Abe',
      colorist: 'Shogakukan Fantasy Lab'
    },
    featured: true,
    newRelease: true
  },
  {
    id: 'M010',
    title: 'Komi Can\'t Communicate Vol. 26',
    publisher: 'Shogakukan',
    character: 'Shoko Komi',
    genre: 'Comedy',
    price: 11.99,
    releaseDate: '2024-04-22',
    coverImage: 'image10.jpg',
    synopsis: 'Komi and Tadano navigate new friendships and confessions during the school festival arc.',
    creators: {
      writer: 'Tomohito Oda',
      artist: 'Tomohito Oda',
      colorist: 'Weekly Shonen Sunday Team'
    },
    featured: false,
    newRelease: true
  },
  {
    id: 'M011',
    title: 'Detective Conan Vol. 101',
    publisher: 'Shogakukan',
    character: 'Conan Edogawa',
    genre: 'Mystery',
    price: 9.99,
    releaseDate: '2024-02-10',
    coverImage: 'image11.jpg',
    synopsis: 'Conan tackles a string of locked room cases while searching for clues on the Black Organization.',
    creators: {
      writer: 'Gosho Aoyama',
      artist: 'Gosho Aoyama',
      colorist: 'Detective Boys Studio'
    },
    featured: false,
    newRelease: false
  },
  {
    id: 'M012',
    title: 'Inuyasha Vizbig Edition Vol. 5',
    publisher: 'Shogakukan',
    character: 'Inuyasha',
    genre: 'Fantasy',
    price: 17.99,
    releaseDate: '2023-12-15',
    coverImage: 'image12.jpg',
    synopsis: 'The shard hunt intensifies as Inuyasha and Kagome confront Naraku\'s latest incarnations.',
    creators: {
      writer: 'Rumiko Takahashi',
      artist: 'Rumiko Takahashi',
      colorist: 'VIZ Remastering Team'
    },
    featured: false,
    newRelease: false
  }
];

// Helper functions to get filtered data
function getComicsByPublisher(publisher) {
  return comicsData.filter(comic => comic.publisher === publisher);
}

function getComicsByCharacter(character) {
  return comicsData.filter(comic => comic.character === character);
}

function getComicsByGenre(genre) {
  return comicsData.filter(comic => comic.genre === genre);
}

function getFeaturedComics() {
  return comicsData.filter(comic => comic.featured);
}

function getNewReleases() {
  return comicsData.filter(comic => comic.newRelease);
}

function getComicById(id) {
  return comicsData.find(comic => comic.id === id);
}

// Get unique values for filters
function getUniquePublishers() {
  return [...new Set(comicsData.map(comic => comic.publisher))];
}

function getUniqueCharacters() {
  return [...new Set(comicsData.map(comic => comic.character))];
}

function getUniqueGenres() {
  return [...new Set(comicsData.map(comic => comic.genre))];
}