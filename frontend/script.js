const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message");

function addMessage(text, type){

    const div = document.createElement("div");

    div.className = "message " + type;

    div.innerHTML = text;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage(){

    const message = input.value.trim();

    if(message==="") return;

    addMessage(message,"user");

    input.value="";

    addMessage("⏳ Nova is thinking...","bot");

    const thinking = document.querySelectorAll(".bot");

    const loading = thinking[thinking.length-1];

    try{

        const response = await fetch("http://127.0.0.1:8000/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:message
            })

        });

        const data = await response.json();

        loading.innerHTML = data.reply;

    }

    catch{

        loading.innerHTML = "❌ Unable to connect to Zynex AI";

    }

}

input.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

document.getElementById("clear").onclick=function(){

    chatBox.innerHTML="";

    addMessage("👋 New chat started. How can I help you?","bot");

}