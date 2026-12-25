function updateClock(){
    const now=new Date();
    document.getElementById("time").textContent=now.toLocaleTimeString();
    document.getElementById("date").textContent=now.toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"});
  }
  updateClock();
  setInterval(updateClock,1000);
