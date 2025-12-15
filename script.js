// below i use an eventlistner and a conditional statment to create an effect that closes all other dropdowns when a new one is opened 
// this will keep the page nice and readable by only allowing one dropdown to be open at a time
document.querySelectorAll("details").forEach(detail => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll("details").forEach(other => {
      if (other !== detail) {
        other.open = false;
      }
    });
  });
});




//first i make an if statment so the js can check if search bar exists
//  fter that i put in a input event listener which filters out topcis as the userr is typing 
const search = document.getElementById("search");

if (search) {
  const topics = document.querySelectorAll("details");

  search.addEventListener("input", () => {
    const query = search.value.toLowerCase().trim();

    topics.forEach(topic => {
      const text = topic.innerText.toLowerCase();
      topic.style.display = text.includes(query) ? "" : "none";
    });
  });
}





// select back to top button, event listner for scroll and once user reaches a certain point button appears and when clicked sends them back to top
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  // show / hide button when scrolling
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 200 ? "block" : "none";
  });

  // scroll to top when clicked
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


//slides
//https://www.w3schools.com/howto/howto_js_filter_lists.asp - to learn about search bars. 
//https://www.w3schools.com/howto/howto_js_scroll_to_top.asp - figure out how to add a back to top button.
//chatgot to find bugs 



