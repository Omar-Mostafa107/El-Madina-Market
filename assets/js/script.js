
// Get all nav links except logo
const navLinks = document.querySelectorAll('.nav-links li:not(.logo)');

// Set active class based on current page URL
function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(li => {
        const link = li.querySelector('a');
        if (link.getAttribute('href') === currentPage) {
            // Remove active class from all links
            navLinks.forEach(item => item.classList.remove('active'));
            // Add active class to current link's parent li
            li.classList.add('active');
        }
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', setActiveLink);

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    document.getElementById("map").innerHTML = "<p>المتصفح لا يدعم تحديد الموقع الجغرافي.</p>";
  }

  function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const mapUrl = `https://www.google.com/maps?q=${lat},${lon}&z=15&output=embed`;
    document.getElementById("map").innerHTML =
      `<iframe src="${mapUrl}" width="100%" height="450" style="border:0;" allowfullscreen loading="lazy"></iframe>`;
  }

  function showError(error) {
    switch(error.code) {
      case error.PERMISSION_DENIED:
        document.getElementById("map").innerHTML = "<p>تم رفض الإذن لتحديد الموقع.</p>";
        break;
      case error.POSITION_UNAVAILABLE:
        document.getElementById("map").innerHTML = "<p>الموقع غير متاح حاليًا.</p>";
        break;
      case error.TIMEOUT:
        document.getElementById("map").innerHTML = "<p>انتهى وقت طلب الموقع.</p>";
        break;
      default:
        document.getElementById("map").innerHTML = "<p>حدث خطأ غير معروف.</p>";
    }
  }
 

 


  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav ul");

     menuBtn.addEventListener("click", () => {
      navList.classList.toggle("show");
    });