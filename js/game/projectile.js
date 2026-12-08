import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Projectile extends GameObject
{
    constructor(x,y, direction, w, h, img){
        super(x,y);
        this.addComponent(new Physics({x:300*direction*-1, y:0},{x:0,y:0},{x:0,y:0}));
        this.addComponent(new Renderer('green', w,h,img));
        this.tag ="projectile";
        this.timer = 5;
        this.timerCount=0;
    }
    update(deltatime){
        this.timerCount+=deltatime;
        if(this.timerCount>=this.timer){
            this.game.removeGameObject(this);
        }
        super.update(deltatime);
    }
}
export default Projectile