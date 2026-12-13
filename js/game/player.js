import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Input from "../engine/input.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import {Images} from "../engine/resources.js"
import Menu from "./menu.js"

class Player extends GameObject{
    constructor(x,y, img=null,bottom){
        super(x,y);
        this.bottom=bottom;
        this.addComponent(new Renderer('blue', 28, 52,img));
        this.addComponent(new Input());
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0}));
        this.direction=-1;
        this.isOnPlatform=false;
        this.jumpforce=300;
        this.isJumping=false;
        this.jumpTime=1;
        this.jumpTimer=0;
        this.score=0;
        this.lives=3;
        this.tag="player";
        this.LastStart={x:x,y:y};
        this.fireCooldown=0.5;
        this.fireCount=0;
    }
    update(deltaTime){
        this.fireCount-=deltaTime;
        let input = this.getComponent(Input);
        let physics = this.getComponent(Physics);
        let renderer = this.getComponent(Renderer);
        if(input.isKeyDown("ArrowLeft")){
            physics.velocity.x=-100;
            this.direction=1;
        }
        else if(input.isKeyDown("ArrowRight")){
            physics.velocity.x=100;
            this.direction=-1;
        }
        else{
            physics.velocity.x=0;
        }
        if(input.isKeyDown("Enter")){
            this.fire();
        }
        if(input.isKeyDown("Space")&& this.isOnPlatform){
            this.startJump();
        }
        if(this.isJumping){
            this.updateJump(deltaTime);
        }
        let platforms = this.game.gameObjects.filter((obj)=>obj.tag==="platform");
        for(const p of platforms){
            if(physics.isColliding(p.getComponent(Physics))){
                if(!this.isJumping){
                    if (p.y-renderer.height>this.y-10){
                        this.y=p.y-renderer.height;
                        physics.velocity.y=0;
                        physics.acceleration.y=0;
                        this.isOnPlatform = true;
                    }
                    else{
                        physics.velocity.x=0;
                        if(this.x < p.x)
                        {
                            this.x = p.x - renderer.width;
                        }
                        else
                        {
                            this.x = p.x + p.getComponent(Renderer).width+1;
                        }
                    }
                }
                else{
                    if ((!(p.y-renderer.height>this.y-3))&&!(p.y+p.h<this.y+renderer.height)){
                        if(this.x < p.x)
                        {
                            this.x = p.x - renderer.width;
                        }
                        else
                        {
                            this.x = p.x + p.getComponent(Renderer).width+1;
                        }
                    }
                    if(p.y+p.h<this.y+renderer.height-10){
                        if(physics.velocity.y<0)
                        physics.velocity.y=0;
                        physics.acceleration.y=0;
                        this.y+=3;
                    }
                }
            }
                if(this.y>this.bottom&&physics.isColliding(p.getComponent(Physics))){
                    this.y=p.y-renderer.height;
                        physics.velocity.y=0;
                        physics.acceleration.y=0;
                        this.isOnPlatform = true;
                }
                else if (this.y>this.bottom){
                    this.lives--;
                    this.x=this.LastStart.x;
                    this.y=this.LastStart.y;
                }
        }
        this.checkCollectables();
        super.update(deltaTime);
    }
    fire(){
        if (this.fireCount<=0){
            let rend = this.getComponent(Renderer);
            let x = this.x + rend.width/2;
            let y = this.y+rend.height/2;
            let p = new Projectile(x,y,this.direction,25,10,Images.bullet);
            this.game.addGameObject(p);
            this.fireCount=this.fireCooldown;
        }
    }
    startJump(){
        if(this.isOnPlatform){
            this.isJumping=true;
            this.jumpTimer=this.jumpTime;
            this.getComponent(Physics).velocity.y=-this.jumpforce;
            this.isOnPlatform=false;
        }
    }
    updateJump(deltaTime){
        this.jumpTimer-=deltaTime;
        if(this.jumpTimer<=0||this.getComponent(Physics).velocity.y>0){
            this.isJumping=false;
        }
    }
    checkCollectables(){
        const physics = this.getComponent(Physics);
        let collectables = this.game.gameObjects.filter(obj=>obj.tag==="collectable");
        for(const c of collectables){
            if(physics.isColliding(c.getComponent(Physics))){
                let ps=new ParticleSystem(c.x,c.y,"yellow",20.1,0,5);
                this.score+=10;
                console.log(this.score);
                this.game.addGameObject(ps);
                this.game.removeGameObject(c);
            }
        }
        let collectableEnd = this.game.gameObjects.filter(obj=>obj.tag==="collectableEnd");
        for(const c of collectableEnd){
            if(physics.isColliding(c.getComponent(Physics))){
				Menu.start();
            }
        }
    }
    collideWithEnemy(){
        this.lives--;
        this.x=this.LastStart.x;
        this.y=this.LastStart.y;
		if (this.lives<0){
			Menu.start();
			this.lives=3;
		}
    }
    setCheckpoint(lastPoint){
        this.LastStart=lastPoint;
    }
}
export default Player;