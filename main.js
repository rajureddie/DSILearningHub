 const data = {
      mountain: {
        name: "Mountain Sports",
        categories: {
          hiking: {
            name: "Hiking & Trekking",
            videos: [
              { title: "Essential Hiking Gear for Beginners", url: "https://www.youtube.com/embed/AVFsC3VFE_o?rel=0" },
              { title: "Trail Running vs. Hiking", url: "https://www.youtube.com/embed/AVFsC3VFE_o?rel=0" },
              { title: "Choosing the Right Backpack", url: "https://www.youtube.com/embed/videoseries?list=PL44d3gP-j_qD2M5kYw0yX9p3f5h1h3h2E" }
            ]
          },
          camping: {
            name: "Camping & Trekking Camp",
            videos: [
              { title: "How to Pitch a Tent Quickly", url: "https://www.youtube.com/embed/videoseries?list=PL44d3gP-j_qD2M5kYw0yX9p3f5h1h3h2E" },
              { title: "Best Camping Recipes", url: "https://www.youtube.com/embed/videoseries?list=PL44d3gP-j_qD2M5kYw0yX9p3f5h1h3h2E" }
            ]
          },
          nature: { name: "Nature & Mountaineering", videos: [] },
          ski: { name: "Ski, Snowboard & Sledge", videos: [] },
          hunting: { name: "Hunting & Dog", videos: [] }
        }
      },
      racket: { name: "Racket Sports", categories: {} },
      fitness: { name: "Fitness", categories: {} },
      running: { name: "Running & Walking", categories: {} },
      team: { name: "Team Sports", categories: {} },
      cycling: { name: "Cycling", categories: {} },
      water: { name: "Water Sports", categories: {} }
    };

    let currentCluster = "";
    let currentCategory = "";

    const clustersElement = document.getElementById("clusters");
    const categoriesElement = document.getElementById("categories");
    const videosElement = document.getElementById("videos");
    const clusterTitleElement = document.getElementById("clusterTitle");
    const categoryTitleElement = document.getElementById("categoryTitle");
    const categoryListElement = document.getElementById("categoryList");
    const videoListElement = document.getElementById("videoList");

    function openCluster(clusterKey) {
      currentCluster = clusterKey;
      clustersElement.style.display = "none";
      categoriesElement.style.display = "block";
      clusterTitleElement.innerText = data[clusterKey].name;

      categoryListElement.innerHTML = "";
      const categories = Object.keys(data[clusterKey].categories);
      if (categories.length === 0) {
        categoryListElement.innerHTML = "<p style='grid-column: 1 / -1; text-align: center;'>No categories found for this cluster.</p>";
        return;
      }

      categories.forEach((catKey) => {
        const cat = data[clusterKey].categories[catKey];
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<span class="icon">🎯</span><h3>${cat.name}</h3>`;
        div.onclick = () => openCategory(catKey);
        categoryListElement.appendChild(div);
      });
    }

    function goBack() {
      clustersElement.style.display = "grid";
      categoriesElement.style.display = "none";
    }

    function openCategory(catKey) {
      currentCategory = catKey;
      categoriesElement.style.display = "none";
      videosElement.style.display = "block";
      categoryTitleElement.innerText = data[currentCluster].categories[catKey].name;

      videoListElement.innerHTML = "";
      const videos = data[currentCluster].categories[catKey].videos;
      if (videos.length === 0) {
        videoListElement.innerHTML = "<p style='grid-column: 1 / -1; text-align: center;'>No videos found for this category.</p>";
        return;
      }

      videos.forEach((video) => {
        const videoCard = document.createElement("div");
        videoCard.className = "video-card";

        videoCard.innerHTML = `
          <div class="video-container">
            <iframe src="${video.url}" title="${video.title}" frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen>
            </iframe>
          </div>
          <div class="video-info">
            <h3>${video.title}</h3>
          </div>
        `;
        videoListElement.appendChild(videoCard);
      });
    }

    function goBackToCategories() {
      videosElement.style.display = "none";
      categoriesElement.style.display = "block";
    }