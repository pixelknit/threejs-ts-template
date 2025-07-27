import Experience from "../Experience";
import Environment from "./Environment";
import Floor from "./Floor";
import Fox from "./Fox";
// import Resources from "../Utils/Resources";

export default class World{
    constructor(){
        this.experience = new Experience();
        this.scene = this.experience.scene;
        this.resources = this.experience.resources;

        //test mesh
        // const testMesh = new THREE.Mesh(
        //     new THREE.BoxGeometry(1,1,1),
        //     new THREE.MeshStandardMaterial({})
        // );
        // this.scene.add(testMesh);

        //Wait for resources
        this.resources.on('ready',()=>{
            //console.log("Resources ready");
            //setup
            this.floor = new Floor();
            this.fox = new Fox();
            this.environment = new Environment();
        });

    }

    update(){
        if (this.fox){
            this.fox.update();
        }
    }
}