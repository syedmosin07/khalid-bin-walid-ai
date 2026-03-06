let messages=document.getElementById("messages");
let history=document.getElementById("history");
let gallery=document.getElementById("gallery");

function newChat(){
messages.innerHTML="";
}

async function send(){

let input=document.getElementById("input");

let text=input.value;

if(!text)return;

add(text,"user");

input.value="";

let bot=add("Thinking...","bot");

let res=await fetch("http://localhost:3000/chat",{

method:"POST",
headers:{ "Content-Type":"application/json" },

body:JSON.stringify({message:text})

});

let data=await res.json();

type(bot,data.reply);

saveHistory(text);

}

function add(text,type){

let div=document.createElement("div");

div.className=type;

div.innerHTML=marked.parse(text);

messages.appendChild(div);

messages.scrollTop=messages.scrollHeight;

hljs.highlightAll();

return div;

}

function type(element,text){

element.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

element.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,10);

}else{

element.innerHTML=marked.parse(text);

hljs.highlightAll();

}

}

typing();

}

function saveHistory(text){

let li=document.createElement("li");

li.innerText=text.slice(0,30);

history.appendChild(li);

}

async function uploadFile(){

let file=document.getElementById("fileUpload").files[0];

let formData=new FormData();

formData.append("file",file);

let res=await fetch("http://localhost:3000/upload",{

method:"POST",
body:formData

});

let data=await res.json();

add(data.reply,"bot");

}

async function generateImage(){

let input=document.getElementById("input");

let prompt=input.value;

if(!prompt)return;

let res=await fetch("http://localhost:3000/image",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({prompt:prompt})

});

let data=await res.json();

let div=document.createElement("div");

let img=document.createElement("img");

img.src=data.image;

let download=document.createElement("a");

download.href=data.image;
download.download="ai-image.png";
download.innerText="⬇ download";
download.className="download";

div.appendChild(img);
div.appendChild(download);

gallery.appendChild(div);

}

function startVoice(){

const recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.onresult=function(event){

document.getElementById("input").value=
event.results[0][0].transcript;

send();

};

recognition.start();

}