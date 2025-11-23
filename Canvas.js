//random code for testing
let a = 5;
console.log(a);

//Main Code Start:>
let context , controller, rectangle, loop;

context = document.querySelector('canvas').getContext('2d');
context.canvas.height = 480;
context.canvas.width = 480;

rectangle ={
    height: 60,
    jumping : true,
    width : 40,
    x:144,
    x_velocity:0,
    y:0,
    y_velocity:0
}

controller={
    left: false,
    right: false,
    up: false,
    keyListener: function(event){
        let key_state = (event.type == "keydown")?true:false;
        switch(event.keyCode){
            case 37: controller.left = key_state; break;
            case 39: controller.right = key_state; break;
            case 38: controller.up = key_state; break;
        }
    }
}

loop = function()
{
    if(controller.up && rectangle.jumping == false)
        {
            rectangle.y_velocity-=20;
            rectangle.jumping = true;
        }

    if(controller.left)
        {
            rectangle.x_velocity-=0.5;
        }

    if(controller.right)
        {
            rectangle.x_velocity+=0.5;
        }
    rectangle.y_velocity+=1.5;
    rectangle.x += rectangle.x_velocity;
    rectangle.y += rectangle.y_velocity;
    rectangle.x_velocity *= 0.9;
    rectangle.y_velocity *= 0.9;

    if(rectangle.y >= context.canvas.height - rectangle.height)
        {
            rectangle.y = context.canvas.height - rectangle.height;
            rectangle.y_velocity = 0;
            rectangle.jumping = false;
        }

    if(rectangle.x >= context.canvas.width - rectangle.width)
        {
            rectangle.x = context.canvas.width - rectangle.width;
            rectangle.x_velocity = 0;
        }

    if(rectangle.x < 0)
        {
            rectangle.x = 0;
            rectangle.x_velocity = 0;
        }

    context.fillStyle = "grey";
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
    context.fillStyle = "gold";
    context.beginPath();
    context.rect(rectangle.x, rectangle.y, rectangle.width, rectangle.height);
    context.fill();

    window.requestAnimationFrame(loop);
}

window.addEventListener("keydown", controller.keyListener);
window.addEventListener("keyup", controller.keyListener);
window.requestAnimationFrame(loop);
