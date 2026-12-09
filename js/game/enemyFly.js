import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"

class EnemyFly extends GameObject
{
    constructor(x,y,w,h,img,dest){
        super(x,y);
        this.home=[x,y];
        this.tag = "enemy";
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('red', w, h, img));
        this.direction =-1;
        this.dest = dest;
        this.return=false;
        this.health=3;
    }
    update(deltatime){
        let phy = this.getComponent(Physics);
        if (!this.return){
            if(this.dest[0]<this.x){
                phy.velocity.x=-100;
                this.direction=1;
            }else{
                phy.velocity.x=100;
                this.direction=-1;
            }
            if(this.dest[1]<this.y){
                phy.velocity.y=-100;
            }else{
                phy.velocity.y=100;
            }
            if((this.dest[0]>this.x-5 && this.dest[0]<this.x+5)&&(this.dest[1]>this.y-5 && this.dest[1]<this.y+5)){
                this.return=true;
            }
        }
        else{
            if(this.home[0]<this.x){
                phy.velocity.x=-100;
                this.direction=1;
            }else{
                phy.velocity.x=100;
                this.direction=-1;
            }
            if(this.home[1]<this.y){
                phy.velocity.y=-100;
            }else{
                phy.velocity.y=100;
            }
            if((this.home[0]>this.x-5 && this.home[0]<this.x+5)&&(this.home[1]>this.y-5 && this.home[1]<this.y+5)){
                this.return=false;
            }
        }
        let player = this.game.gameObjects.filter(obj => obj.tag == "player")[0];
        if(phy.isColliding(player.getComponent(Physics))){
            player.collideWithEnemy();
        }
        let projectiles = this.game.gameObjects.filter((obj)=>obj.tag == "projectile");
        for (let p of projectiles){
            if(phy.isColliding(p.getComponent(Physics))){
                this.game.removeGameObject(p);
                this.health--;
                if(this.health<=0){
                    this.game.removeGameObject(this);
                }
            }
        }
        super.update(deltatime);
    }
}

export default EnemyFly;