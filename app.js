function switchTab(name){
  document.querySelectorAll(".tab").forEach(function(t){t.classList.remove("on");});
  document.querySelectorAll(".nav").forEach(function(n){n.classList.remove("active");});
  document.getElementById("tab-"+name).classList.add("on");
  document.getElementById("tab-"+name+"-btn").classList.add("active");
}