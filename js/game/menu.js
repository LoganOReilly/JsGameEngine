import Game from "../engine/game.js"
import Button from "./button.js"

class Menu extends Game{
    constructor(canvasName){
        super(canvasName);
        let strt = new Button(500,300,100,40,'purple',"Start");
        this.camera.target = strt;
        this.addGameObject(strt);
    }
}
export default Menu