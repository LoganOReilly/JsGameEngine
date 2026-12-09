import GameObject from "../engine/gameObject.js"
import {AudioFiles} from "../engine/resources.js"
class AudioManager extends GameObject
{
    constructor(x,y)
    {
        super(x,y);
    }    
    PlaySound(sound)
    {
        
        if(sound === "Jump")
            AudioFiles.jump.play();
        else if(sound === "collect")
        {
            AudioFiles.collect.play(); 
            AudioFiles.collect.volume *= 1.1; 
        }
        else if(sound === "bgm")
        {
            AudioFiles.bgm.play();
	}
    }
}

export default AudioManager