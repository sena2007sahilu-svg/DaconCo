document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);

    fetch('submit_review.php', {
        method: 'POST',
        body: formData
    }).then(response => response.text())
      .then(data => {
        alert(data);
        this.reset();
        loadReviews();
    });
});

const translations = {
  en: {
    welcome: "Welcome to our website",
    services: "Our Services",
    contact: "Contact Us"
  },
  am: {
    welcome: "ወደ ድህረገፅ እንኳን በደህና መጡ",
    services: "አገልግሎቶቻችን",
    contact: "አግነኙን"
  }
};

function loadReviews() {
    fetch('fetch_reviews.php')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('reviews');
            container.innerHTML = '';
            data.forEach(review => {
                container.innerHTML += `
                    <div class="review">
                        <strong>${review.username}</strong> 
                        <span>(${review.rating} ⭐)</span><br>
                        <p>${review.review}</p>
                        <small>${review.created_at}</small>
                    </div>
                `;
            });
        });
}

window.onload = loadReviews;
