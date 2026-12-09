import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Collectable from "./collectable.js"
import {Images} from "../engine/resources.js"
import {AudioFiles} from "../engine/resources.js"
import Enemy from "./enemy.js"
import PlayerUI from "./playerUI.js"
import Checkpoint from "./checkpoint.js"
import AudioManager from "./audioManager.js"
import Button from "./button.js"

class Level extends Game
{
    constructor(canvasName){
        super(canvasName);
        let bottom = this.canvas.height;
        this.player = new Player(0,bottom-200,Images.player,bottom);
        this.audioManager = new AudioManager(0,0);
        this.audioManager.PlaySound("bgm");
        this.camera.target=this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);
        let pauseButton = new Button(this.canvas.height-120,10,100,20,'purple',"Pause");
        let platforms = [
            new Platform(0, bottom-20, 400, 20, 'brown', Images.tile),
            new Platform(450, bottom-20, 400, 20, 'brown', Images.tile),
            new Platform(0, bottom-120, 200, 20, 'brown', Images.tile),
            new Platform(300, bottom-150, 100, 20, 'brown', Images.tile),
            new Platform(500, bottom-180, 250, 20, 'brown', Images.tile),
            new Platform(900, bottom-20, 700, 20, 'brown', Images.tile),
            new Platform(600, bottom-540, 100, 20, 'brown', Images.tile),
            new Platform(400, bottom-420, 200, 20, 'brown', Images.tile),
            new Platform(650, bottom-280, 50, 20, 'brown', Images.tile),
            new Platform(800, bottom-480, 100, 20, 'brown', Images.tile),
            new Platform(850, bottom-420, 20, 420, 'brown', Images.tile),
            new Platform(0, bottom-1500, 2000, 620, 'brown', Images.tile),
        ];
        for (const p of platforms){
            this.addGameObject(p);
        }
        let collectables=[
            new Collectable(150, bottom-50,30,30,"yellow",Images.collectible),
            new Collectable(635, bottom-580,30,30,"yellow",Images.collectible),
            new Collectable(635, bottom-680,30,30,"yellow",Images.collectible),
            new Collectable(450, bottom-850,30,30,"yellow",Images.collectible)
        ];
        for (const c of collectables){
            this.addGameObject(c);
        }
        let enemies = [
            new Enemy(260,bottom-80, 32, 40, Images.enemy, 50),
            new Enemy(600,bottom-240, 32, 40, Images.enemy, 100)
        ];
        for (const e of enemies){
            this.addGameObject(e);
        }
        let checkpoint = [
            new Checkpoint(600, bottom-740, 20, 20, Images.checkpoint)
        ];
        for (const c of checkpoint){
            this.addGameObject(c);
        }
        
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
        this.addGameObject(pauseButton);
    }
}

export default Level
