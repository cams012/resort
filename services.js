document.addEventListener("DOMContentLoaded", function() {
  function showVideo(videoUrl) {
    var video = document.createElement("video");
    video.src = videoUrl;
    video.controls = true;
    video.autoplay = true;
    video.loop = true;
    video.style.position = "absolute";
    video.style.top = "50%";
    video.style.left = "50%";
    video.style.transform = "translate(-50%, -50%)";
    video.style.zIndex = "1001";
    video.style.maxWidth = "80vw";
    video.style.maxHeight = "80vh";

    var overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
    overlay.style.zIndex = "1000";
    overlay.addEventListener("click", function() {
      overlay.remove();
    });

    overlay.appendChild(video);
    document.body.appendChild(overlay);
  }

  function attachVideoSelectionHandler() {
    var serviceTitles = document.querySelectorAll(".text h3");

    serviceTitles.forEach(function(title) {
      title.addEventListener("click", function() {
        var service = this.innerText.trim().toUpperCase();
        var videoUrl;
        switch (service) {
          case "TEAMBUILDINGS":
            videoUrl = "teambuilding.mp4";
            break;
          case "DAY/NIGHT TOUR":
            videoUrl = "Dntour.mp4";
            break;
          case "OCCASION":
            videoUrl = "occ.mp4";
            break;
          case "WEDDINGS":
            videoUrl = "wedding.mp4";
            break;
          default:
            videoUrl = "";
            break;
        }

        if (videoUrl) {
          showVideo(videoUrl);
        }
      });
    });
  }

  attachVideoSelectionHandler();
});
