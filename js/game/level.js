import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Collectable from "./collectable.js"
import CollectableEnd from "./collectableEnd.js"
import {Images} from "../engine/resources.js"
import {AudioFiles} from "../engine/resources.js"
import Enemy from "./enemy.js"
import EnemyFly from "./enemyFly.js"
import PlayerUI from "./playerUI.js"
import Checkpoint from "./checkpoint.js"
import AudioManager from "./audioManager.js"
import Button from "./button.js"
import LockDoor from "./lockDoor.js"
import Paralax from "./paralax.js"

class Level extends Game
{
    constructor(canvasName){
        super(canvasName);
        let bottom = this.canvas.height;
        this.player = new Player(20,bottom-200,Images.player,bottom);
        this.audioManager = new AudioManager(0,0);
        this.audioManager.PlaySound("bgm");
        this.camera.target=this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);
        let pauseButton = new Button(this.canvas.height-120,10,100,20,'purple',"Pause");
        let paralax=[
            new Paralax(0,10200,30*3, Images.paralax4 ,0.01),
            new Paralax(30*3,10200,36*3, Images.paralax3 ,0.05),
            new Paralax(66*3,10200,80*3, Images.paralax2 ,0.1),
            new Paralax(146*3,10200,186*3, Images.paralax1 ,0.2)
        ];
        for (const p of paralax){
            this.addGameObject(p);
        }
        let platforms = [
            new Platform(0, bottom-20, 400, 20, 'brown', Images.tile),
            new Platform(450, bottom-20, 400, 20, 'brown', Images.tile),
            new Platform(0, bottom-120, 200, 20, 'brown', Images.tile),
            new Platform(300, bottom-150, 100, 20, 'brown', Images.tile),
            new Platform(500, bottom-180, 250, 20, 'brown', Images.tile),
            new Platform(900, bottom-20, 1000, 20, 'brown', Images.tile),
            new Platform(600, bottom-540, 100, 20, 'brown', Images.tile),
            new Platform(400, bottom-420, 200, 20, 'brown', Images.tile),
            new Platform(650, bottom-280, 50, 20, 'brown', Images.tile),
            new Platform(800, bottom-480, 100, 20, 'brown', Images.tile),
            new Platform(850, bottom-460, 20, 460, 'brown', Images.tile),
            new Platform(0, bottom-480, 20, 460, 'brown', Images.tile),
            new Platform(0, bottom-1500, 2000, 620, 'brown', Images.tile),
            new Platform(0, bottom-1000, 100, 520, 'brown', Images.tile),
            new Platform(0, bottom-640, 450, 20, 'brown', Images.tile),
            new Platform(1850, bottom-660, 20, 460, 'brown', Images.tile),
            new Platform(850, bottom-460, 120, 20, 'brown', Images.tile),
            new Platform(1050, bottom-260, 420, 20, 'brown', Images.tile),
            new Platform(1000, bottom-360, 40, 20, 'brown', Images.tile),
            new Platform(1300, bottom-360, 140, 20, 'brown', Images.tile),
            new Platform(950, bottom-160, 220, 20, 'brown', Images.tile),
            new Platform(1550, bottom-500, 120, 20, 'brown', Images.tile),
        ];
        for (const p of platforms){
            this.addGameObject(p);
        }
        let collectables=[
            new Collectable(150, bottom-50,30,30,"yellow",Images.collectible),
            new Collectable(635, bottom-580,30,30,"yellow",Images.collectible),
            new Collectable(635, bottom-680,30,30,"yellow",Images.collectible),
            new Collectable(450, bottom-850,30,30,"yellow",Images.collectible),
            new Collectable(1450, bottom-50,30,30,"yellow",Images.collectible),
            new Collectable(1350, bottom-500,30,30,"yellow",Images.collectible),
            new Collectable(1650, bottom-350,30,30,"yellow",Images.collectible),
            new Collectable(1050, bottom-250,30,30,"yellow",Images.collectible),
            new CollectableEnd(1950, bottom-150,60,60,"yellow",Images.collectible),
        ];
        for (const c of collectables){
            this.addGameObject(c);
        }
        let enemies = [
            new Enemy(260,bottom-80, 32, 40, Images.enemy, 50),
            new Enemy(600,bottom-240, 32, 40, Images.enemy, 100),
            new EnemyFly(600,bottom-240, 42, 60, Images.enemyFly, [100,200]),
            new Enemy(1260,bottom-80, 32, 40, Images.enemy, 100),
            new Enemy(880,bottom-530, 32, 40, Images.enemy, 700),
            new EnemyFly(900,bottom-140, 42, 60, Images.enemyFly, [1400,100]),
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
        let lockDoor = [
            new LockDoor(855, bottom-920, 10, 460, 'brown', Images.lockDoor, 40),
            new LockDoor(1855, bottom-320, 10, 460, 'brown', Images.lockDoor, 80),
        ];
        for (const l of lockDoor){
            this.addGameObject(l);
        }
        
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
        this.addGameObject(pauseButton);
    }
}

export default Level
