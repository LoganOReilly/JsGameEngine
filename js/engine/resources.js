// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  checkpoint: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: new Audio('./resources/audio/jump.mp3'), // The file path of the jump sound.
  collect: new Audio('./resources/audio/collect.mp3'), // The file path of the collect sound.
  bgm: new Audio('./resources/audio/joyful-jingle.mp3'), // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/OC.png'; // Update the image path
Images.tile.src = './resources/images/GrassMid.png';

// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/EvilOC.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/FloweryCoin.png";
Images.checkpoint.src = "./resources/images/collectible/star.png";
//Images.projectile.src = "./resources/images/collectible/star.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
