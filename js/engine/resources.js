// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  enemyFly: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  checkpoint: new Image(),
  lockDoor: new Image(),
  bullet: new Image(),
  paralax1: new Image(),
  paralax2: new Image(),
  paralax3: new Image(),
  paralax4: new Image(),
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
Images.enemyFly.src = './resources/images/enemy/EvilOCFly.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/FloweryCoin.png";
Images.checkpoint.src = "./resources/images/collectible/star.png";
Images.lockDoor.src = "./resources/images/lockDoor.png";
Images.bullet.src = "./resources/images/collectible/star.png";
Images.paralax1.src = "./resources/images/paralax1.png";
Images.paralax2.src = "./resources/images/paralax2.png";
Images.paralax3.src = "./resources/images/paralax3.png";
Images.paralax4.src = "./resources/images/paralax4.png";
//Images.projectile.src = "./resources/images/collectible/star.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
