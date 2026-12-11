////////////////////////////////  FILTER //////////////////////////////


filterSelection("logo-designs")
function filterSelection(c) {
  var x, i;
  x = document.getElementsByClassName("filterDiv");
  if (c == "all") c = "";
  for (i = 0; i < x.length; i++) {
    w3RemoveClass(x[i], "show");
    if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
  }
}

function w3AddClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {element.className += " " + arr2[i];}
  }
}

function w3RemoveClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);     
    }
  }
  element.className = arr1.join(" ");
}

// Add active class to the current button (highlight it)
var btnContainer = document.getElementById("myBtnContainer");
var btns = btnContainer.getElementsByClassName("btn-filter");

for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    // STEP 1: Remove "active" from all buttons
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.remove("active");
    }
    // STEP 2: Add "active" to the clicked button
    this.classList.add("active");
  });
}

(function () {
  var overlay = document.createElement("div");
  overlay.className = "glass-lightbox";
  overlay.innerHTML = '<button type="button" class="glass-lightbox-close" aria-label="Close">&times;</button><button type="button" class="glass-lightbox-nav prev" aria-label="Previous">&#8249;</button><button type="button" class="glass-lightbox-nav next" aria-label="Next">&#8250;</button><img alt=""><p class="glass-lightbox-count"></p>';
  document.body.appendChild(overlay);
  var img = overlay.querySelector("img");
  var count = overlay.querySelector(".glass-lightbox-count");
  var gallery = [];
  var index = 0;

  function show(i) {
    if (!gallery.length) return;
    index = (i + gallery.length) % gallery.length;
    var link = gallery[index];
    var thumb = link.querySelector("img");
    img.src = link.getAttribute("href");
    img.alt = thumb ? thumb.alt : "Portfolio piece";
    count.textContent = (index + 1) + " / " + gallery.length;
    overlay.classList.add("open");
  }

  function closeLightbox() {
    overlay.classList.remove("open");
    img.removeAttribute("src");
  }

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay || event.target.classList.contains("glass-lightbox-close")) closeLightbox();
    if (event.target.classList.contains("prev")) show(index - 1);
    if (event.target.classList.contains("next")) show(index + 1);
  });

  document.addEventListener("keydown", function (event) {
    if (!overlay.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  document.querySelectorAll(".portfolio-demo a, .featured-card").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var group = link.closest(".portfolio-demo") || link.closest(".featured-grid") || document;
      gallery = Array.prototype.filter.call(group.querySelectorAll("a"), function (item) {
        return item.offsetParent !== null;
      });
      show(Math.max(0, gallery.indexOf(link)));
    });
  });
})();
