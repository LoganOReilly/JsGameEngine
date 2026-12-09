import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js"

class Paralax extends GameObject
{
    constructor(y,w,h,img,scaleFactor){
        super(0,y);
        this.addComponent(new HorizontalTileRenderer('lightBlue', w, h, img));
        this.scaleFactor = scaleFactor;
    }
    update(deltatime){
        let player = this.game.gameObjects.filter(obj => obj.tag == "player")[0];
        this.x=player.x*-this.scaleFactor;
    }
}

export default Paralax;