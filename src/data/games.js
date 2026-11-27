const g=(slug,title,genre,cat,rating,platforms,year,c1,c2,desc)=>({slug,title,genre,cat,rating,platforms,year,c1,c2,desc})
const gameCatalog=[
g('cyberpunk-2077','Cyberpunk 2077','Action RPG','RPG',4.4,['PC','PS5','Xbox'],2020,'#A855F7','#00E5FF','An open-world story set in Night City, a megalopolis obsessed with power and body modification.'),
g('elden-ring','Elden Ring','Action RPG','RPG',4.8,['PC','PS5','Xbox'],2022,'#f59e0b','#7c2d12','Rise, Tarnished, and explore a vast world created by Hidetaka Miyazaki and George R. R. Martin.'),
g('call-of-duty','Call of Duty','Shooter','FPS',4.2,['PC','PS5','Xbox'],2023,'#22c55e','#052e16','Fast, large-scale military multiplayer and campaign combat.'),
g('god-of-war','God of War','Action Adventure','Action',4.9,['PC','PS5'],2022,'#38bdf8','#1e1b4b','Kratos and Atreus journey through the Norse realms in a story of fatherhood and fate.'),
g('valorant','Valorant','Tactical Shooter','FPS',4.3,['PC'],2020,'#FF3D71','#4c0519','A 5v5 character-based tactical shooter built on precise gunplay and agent abilities.'),
g('fortnite','Fortnite','Battle Royale','Action',4.1,['PC','PS5','Xbox','Mobile'],2017,'#A855F7','#1e3a8a','Drop in, build, and be the last one standing in a constantly evolving world.'),
g('forza-horizon-5','Forza Horizon 5','Racing','Racing',4.6,['PC','Xbox'],2021,'#fb923c','#164e63','Race across a vibrant, ever-changing Mexico in hundreds of cars.'),
g('resident-evil-4','Resident Evil 4','Survival Horror','Horror',4.7,['PC','PS5','Xbox'],2023,'#ef4444','#1c1917','Leon Kennedy fights through a remote village in this reimagined survival horror classic.')]
const playDestinations = {
  'cyberpunk-2077': { launchUrl: 'steam://run/1091500', playUrl: 'https://store.steampowered.com/app/1091500/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches the installed Steam game. If it is not installed, use the Steam page to get it.' },
  'elden-ring': { launchUrl: 'steam://run/1245620', playUrl: 'https://store.steampowered.com/app/1245620/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches the installed Steam game. If it is not installed, use the Steam page to get it.' },
  'call-of-duty': { launchUrl: 'steam://run/3595270', playUrl: 'https://store.steampowered.com/app/3595270/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches Modern Warfare III (2023) through Steam. If it is not installed, use the Steam page to get it.' },
  'god-of-war': { launchUrl: 'steam://run/1593500', playUrl: 'https://store.steampowered.com/app/1593500/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches the installed Steam game. If it is not installed, use the Steam page to get it.' },
  'valorant': { launchUrl: 'https://playvalorant.com/en-us/download/', playUrl: 'https://playvalorant.com/en-us/download/', playLabel: 'Play Online', playProvider: 'Riot Games', playNote: "Opens Riot's official VALORANT page. Install the game and sign in to play." },
  'fortnite': { launchUrl: 'https://www.xbox.com/en-us/play/games/fortnite-battle-royale/9p6lnn3kz75r', playUrl: 'https://www.xbox.com/en-us/play/games/fortnite-battle-royale/9p6lnn3kz75r', playLabel: 'Play Online', playProvider: 'Xbox Cloud Gaming', playNote: 'Starts Fortnite cloud play. A Microsoft account and supported region/device are required.' },
  'forza-horizon-5': { launchUrl: 'steam://run/1551360', playUrl: 'https://store.steampowered.com/app/1551360/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches the installed Steam game. If it is not installed, use the Steam page to get it.' },
  'resident-evil-4': { launchUrl: 'steam://run/2050650', playUrl: 'https://store.steampowered.com/app/2050650/', playLabel: 'Play Online', playProvider: 'Steam', playNote: 'Launches the installed Steam game. If it is not installed, use the Steam page to get it.' },
}

export const games = gameCatalog.map(game => ({ ...game, ...playDestinations[game.slug] }))
export const categories=[['Action','Fast combat and bold set pieces.'],['Adventure','Story-led worlds to explore.'],['RPG','Build your character, shape your story.'],['FPS','Precision aiming, high stakes.'],['Racing','Speed, tuning and track mastery.'],['Sports','Play the game you love.'],['Strategy','Outthink every opponent.'],['Horror','Survive what waits in the dark.']].map(([name,desc],i)=>({name,desc,hue:[270,190,330,150,30,210,250,0][i]}))


