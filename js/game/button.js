import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Level from "./level.js"

class Button extends GameObject{
    constructor(x,y,w,h,colour,txt){
        super(x,y);
        this.width = w;
        this.height = h;
        this.colour = colour;
        this.text = txt;
        this.addComponent(new Renderer(w,h));
        this.handler = this.click.bind(this);
        document.addEventListener('click', this.handler,false);
    }
    draw(ctx){
        ctx.fillStyle=this.colour;
        ctx.fillRect(this.game.camera.x+this.x, this.game.camera.y+this.y, this.width, this.height);
        ctx.textAlign = "center";
        ctx.font = "20px serif";
        ctx.fillStyle="white";
        ctx.textBaseline = "top";
        ctx.fillText(this.text, this.game.camera.x+this.x+this.width/2, this.game.camera.y+this.y+((this.height-18)/2));
    }
    click(event)
  {
      let rect = this.game.canvas.getBoundingClientRect();
      let width = this.width;
      let height = this.height;
      let clientX=event.x-rect.left;
      let clientY=event.y-rect.top;
      if (clientX >= this.x && clientX<= this.x + width && clientY>= this.y && clientY<= this.y + height) 
      {
        if(this.text === "Start"){
            const level = new Level(this.game.canvas.id);
            level.start();
            document.removeEventListener('click',this.handler,false);
        }
        if(this.text === "Pause"){
            this.game.pauseGame();
            if(this.game.pause)
               this.game.audioManager.PauseSound("bgm");
           else
               this.game.audioManager.PlaySound("bgm");
        }
      }
  }

}
export default Button