import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"

class Checkpoint extends GameObject{
    constructor(x,y,w,h,img){
        super(x,y);
        this.addComponent(new Renderer('gold',w,h,img));
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0},{x:0,y:0}));
        this.tag="checkpoint";
    }
    update(deltatime){
        let phy = this.getComponent(Physics);
        let player = this.game.gameObjects.filter(obj => obj.tag == "player")[0];
        if(phy.isColliding(player.getComponent(Physics))){
            player.setCheckpoint({x:this.x,y:this.y});
        }
        super.update(deltatime);
    }
}
export default Checkpoint