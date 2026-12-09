import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js"

class LockDoor extends GameObject{
    constructor(x,y,w,h,colour,img, coins){
        super(x,y);
        this.h=h;
        this.coins = coins;
        this.addComponent(new HorizontalTileRenderer(colour,w,h,img));
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0},{x:0,y:0}));
        this.tag="platform";
    }
    update(deltatime){
        let player = this.game.gameObjects.filter(obj => obj.tag == "player")[0];
        if(player.score>=this.coins){
            this.game.removeGameObject(this);
        }
    }
}


export default LockDoor;