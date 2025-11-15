//  data- is a custom attribute that you can add to any HTML element to store extra information (data) that doesn’t affect how the page looks — but can be easily accessed in JavaScript.
// eg:
// <div data-name="Sahil" data-age="22"></div>

// ⚡ Quick rules

// ✅ You can use data-* on any HTML element
// ✅ You can store any string value
// ✅ Browser ignores it visually, but JS can read/write it
// ❌ Don’t use it for sensitive data (not secure)
// ✅ Great for attaching metadata, IDs, states, etc.

// ==============================================================================================

    const lazyImages = document.querySelectorAll('.lazy-img');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;   // Replace data-src with actual src
          img.addEventListener('load', () => {
            img.classList.add('loaded');
          });
          obs.unobserve(img); // Stop observing after loading
        }
      });
    }, {
      root: null,   // observes entire viewport  
      threshold: 0.1 // triggers when 10% visible
    });

    lazyImages.forEach(img => observer.observe(img));


